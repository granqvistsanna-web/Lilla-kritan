// 071 Silversången: kullen (hemma). Tre delar ur samma kod, window.DEL i index.html:
//   DEL 1 (kullen/)           sångtid 10,6–22,3  02a–03c: hålet i papperet, katten kommer in och tittar upp på raketen, "Titta, en raket!",
//                             "En silvrig raket!" (kawaiiögon 1 av 3), "Kom, nu åker vi!": katten går in bakom raketen, huvudet i fönstret. Katten är ensam (inga vänner i början).
//                             03e (motorn tänds) ligger i ../resan/ (03d2), inte här.
//   DEL 2 (kullen/hemma/)     sångtid 41,0–60,6  05a–05e: molnen öppnar sig, alla tittar runt, hunden pekar, katten tar upp skeden
//                             (klistermärke på "sked", glans på "blank"), ugglan pekar på ringen i gräset (klistermärke, glans på "glittrar"), moln upp.
//   DEL 3 (kullen/landning/)  sångtid 163,0–173,0 10b–10c: raketen landar mjukt, hunden och ugglan vinkar, katten skuttar ut och vinkar.
// Komposition (Sanna 2026-12-02: "center rocket bigger rocket smaller animals beside rocket"): raketen i mitten (RS 1,05), djuren
// mindre (kroppshöjd 327 px) bredvid. Katten står alltid i raketens grupp (R.over, framför skrovet), så att den kan hoppa in genom
// fönstret utan lagerbyte mitt i bild: i fönstret byts den mot katten i R.inne (klippt i fönstret) när den är helt inne i cirkeln.
const DEL = window.DEL || 1;
// DEL 1: katten ensam på kullen (Sanna 2026-12-02 "remove cats friends from intro scene"), lite större (370 px); hunden och ugglan finns bara i landningen
const [T0, T1] = { 1: [10.6, 22.3], 2: [41.0, 60.6], 3: [163.0, 173.0], 4: [41.0, 64.464] }[DEL];   // DEL 4 till 64,464: ringscenen lånar refräng 2:s första rad (60,6 + 7 × 0,552); två slag längre närbild på ringen och en kritövergång till refräng 2 (Sanna 2026-12-02: "make scene a bit longer and smoother transition")
window.DURATION = T1 - T0; window.SANG = [T0, T1];

const KS = DEL === 1 ? 0.52 : 0.46, US = KS * 711 / 760, KH = 711 * KS, GOLV = 905;   // kroppshöjd 711 (katt, hund) och 760 (ugglan) i riggen → alla 327 px
let RF = [960, 900], RS = 1.05;                                        // raketens fot och skala (DEL 2: längre bak, se nedan)
const STA = DEL === 2 ? { katt: 700, hund: 1240, uggla: 1540 } : DEL === 3 ? { katt: 470, hund: 1470, uggla: 1725 } : { katt: 470, hund: 1430, uggla: 1705 };   // DEL 3: lite åt höger, så att hunden är helt utanför halvnära (10c)
if (DEL === 2) { RF = [960, 850]; RS = 0.85; }                          // hemma står raketen bakom figurerna (storyboard 05a)
if (DEL === 4) { RF = [330, 905]; RS = 0.85; }                          // månen: raketen till vänster, filten i mitten, kratern till höger
const tillRaket = ([x, y]) => [(x - RF[0]) / RS + RAKET.mitt[0], (y - RF[1]) / RS + RAKET.fot];
const FONSTER_FOT = () => [RAKET.fonster[0] + KATT_I.dx + 2 * KATT_I.k, RAKET.fonster[1] + KATT_I.dy + (RIGG.katt.FOTTER - 420) * KATT_I.k];   // som stallKatt
const UPP = 60, LITEN = 0.27;    // katten helt inne i fönstercirkeln: 60 px högre och lite mindre än när den sitter
let F, R, K;

// sakerna (skedSvg, ringasken, SKED_BILD, RING_BILD …) ligger i saker.js, så att slutet kan använda samma saker
const SKED_L = 105, RING_R = 34, RING_P = [1990, 868];   // skeden ca 32 % av kroppshöjden; ringasken på golvet vid gräskanten till höger om ugglan, fri från figurerna (detaljen)

// tassens spets i världen (kamerans koordinater), mätt ur den synliga armbilden: kaj-arm-r.png tassen (879, 632)
function tass(fig) { const el = [...fig.g.querySelectorAll('image.arm-r')].find(e => +e.getAttribute('opacity') > 0.5) || fig.g.querySelector('image.arm-r');
  const m = $('kamera').getCTM().inverse().multiply(el.getCTM()), p = new DOMPoint(879, 632).matrixTransform(m); return [p.x, p.y]; }

// --- katten -----------------------------------------------------------------------------------------------------------------------
// ute: på marken eller i luften (x, y i världen, k = skala i världen); inne: i fönstret (lyft i raketens px, k i raketens px)
function kattUte(x, y, k, f, P, ben = true) { F.ute.vis(true); F.inne.vis(false); F.bak?.vis(false); const [px, py] = tillRaket([x, y]); F.ute.stall(px, py, k / RS); F.ute.rita(f, P, ben); }
function kattUteR(px, py, k, f, P) { F.ute.vis(true); F.inne.vis(false); F.bak?.vis(false); F.ute.stall(px, py, k); F.ute.rita(f, P, true); }
function kattInne(lyft, k, f, P, ben = false) { F.ute.vis(false); F.inne.vis(true); F.bak?.vis(false); const [fx, fy] = FONSTER_FOT(); F.inne.stall(fx, fy - lyft, k); F.inne.rita(f, P, ben); }
// hoppet mellan marken (g = [x, y] i världen) och fönstret: u 0 = marken, 1 = helt inne i fönstret (lyft UPP, skala LITEN)
function hoppBana(g, u, hojd = 190) { const [sx, sy] = tillRaket(g), [fx, fy] = FONSTER_FOT(), e = sm(u);
  return [lerp(sx, fx, e), lerp(sy, fy - UPP, u) - hojd * Math.sin(Math.PI * u), KS / RS * Math.pow(LITEN / (KS / RS), e)]; }


// --- in och ut bakom raketen (Sanna 2026-12-02: "cat enter and exit rocket by going behind it and showing up in window", ersätter luckan) ---
// F.bak står först i raketens grupp, bakom skrovet och fönstrets insida, i samma skala som ute (inget storlekshopp, samma vita kant).
// bakklipp gömmer allt under fenornas överkant inom raketens bredd, så att tassarna aldrig syns mellan fenorna.
function byggBak() {
  R.g.insertAdjacentHTML('afterbegin', `<clipPath id="bakklipp"><path clip-rule="evenodd" d="M-3000 -3000H3600V3600H-3000Z M-20 705H${RAKET.w + 20}L${RAKET.w + 50} 3000H-50Z"/></clipPath><g class="bak" clip-path="url(#bakklipp)"></g>`);
  F.bak = ny('katt', R.g.querySelector('.bak')); F.bak.vis(false);
}
function kattBak(x, f, P) { F.ute.vis(false); F.inne.vis(false); F.bak.vis(true); const [px, py] = tillRaket([x, GOLV]); F.bak.stall(px, py, KS / RS); F.bak.rita(f, P, true); return [F.bak, R.bak]; }
// går (små steg som i 02a) från x0 till x1 mellan t0 och t1; flyt: månen, längre och mjukare steg
function kattGar(x0, x1, t0, t1, f, P = {}, flyt = false) {
  const q = kl((NU - t0) / (t1 - t0)), n = flyt ? 2 : 3, steg = q > 0 && q < 1 ? Math.abs(Math.sin(n * Math.PI * q)) : 0, sid = Math.sign(x1 - x0);
  return kattBak(lerp(x0, x1, flyt ? (1 - Math.cos(Math.PI * q)) / 2 : sm(q)), f, pos(F.ute.L, { rikt: 0.5 * sid, upp: 0.2, lyft: -(flyt ? 34 : 18) * steg, oron: [-5, -5], ...P }, liv(0.5)));
}

// --- hunden och ugglan ----------------------------------------------------------------------------------------------------------------
function van(n, x, k, f, p) { const G = F[n]; G.stall(x, GOLV, k); G.rita(f, pos(G.L, p, liv(0.5))); }

// Kameran (granskningen 2026-12-02, punkt 11): fasta utsnitt, högst en åkning per rad. zIn = en kort inåkning på ordet som stannar kvar (1 s).
const zIn = (t, t0, amp = 0.07, d = 1.0) => 1 + amp * sm(kl((t - t0) / d));

// --- DEL 1: 02a–03c ---------------------------------------------------------------------------------------------------------------
const ID1 = [['02a', 10.6], ['02b', 13.43], ['03a', 15.64],   // klippen på slaget: sångtid 0,18 + k × 0,552 (granskningen 2026-12-02)
             ['03b', 18.0], ['03c', 19.8]];
const SATS = 19.85, RAKET_ORD = 16.4;
// 03c "Kom, nu åker vi!": går bakom raketen (försvinner bakom skrovets kant), ett kort slag (klonk), huvudet dyker upp i fönstret och vinkar
const GA1 = [19.85, 20.75], KLONK1 = 20.82, POP1 = [20.95, 21.23], VINK1 = 21.3;   // dold ca 0,4 s
function del1(id) {
  const L = F.ute.L, l = liv(0.5);
  // katten går in från vänster (10,9–12,5) med små skutt, stannar, tittar upp på raketen (12,7), öronen reser sig
  if (NU < SATS) {
    const ga = kl((NU - 10.9) / 1.6), x = lerp(-260, STA.katt, sm(ga)), steg = ga > 0 && ga < 1 ? Math.abs(Math.sin(4 * Math.PI * ga)) : 0;
    const titt = del(12.6, 13.0, NU), glad = Math.max(puls(18.0, 18.25, 19.6, 19.9, NU), del(19.75, 19.95, NU)), kaw = puls(18.1, 18.35, 19.5, 19.8, NU);
    let f = ans(L, 'nyfiken', 'forvanad', del(13.4, 13.9, NU) * (1 - glad));
    if (glad > 0) f = kawaii(ans(L, 'forvanad', 'jatteglad', glad), kaw);
    f = { ...f, titt: [6 * titt, -9 * titt] };
    const skutt = Math.max(bump(18.15, 18.5, NU), bump(18.5, 18.85, NU)) * 26;
    kattUte(x, GOLV, KS, f, pos(L, { rikt: 0.5 * (1 - titt) + 0.35 * titt, upp: titt, oron: [-7 * del(13.4, 13.8, NU), -7 * del(13.4, 13.8, NU)], lyft: -24 * steg - skutt,
      armar: [8 + 60 * glad, 8 + 60 * glad], strack: 0.03 * titt }, ga < 1 ? liv(0.3) : l), true);
  } else if (NU < POP1[0]) { kattGar(STA.katt, RF[0], GA1[0], GA1[1], ans(L, 'glad', 'jatteglad', 1));   // bakom raketen; står kvar dold tills huvudet dyker upp
  } else {
    // inne: huvudet dyker upp i fönstret underifrån (lite studs) och vinkar (armen bakom kroppen, som alltid)
    const p = del(POP1[0], POP1[1], NU), lyft = -230 * (1 - p) + 10 * bump(POP1[1] - 0.1, POP1[1] + 0.15, NU);
    kattInne(lyft, KATT_I.k, ans(L, 'glad', 'jatteglad', 1), pos(L, { rikt: 0.2, armar: [8 + vink(VINK1, 22.4), 8], oron: [-5, -5] }, liv(0.5)), false);
  }
  // raketen: glansen sveper en gång i 02a och på "raket"
  glans(R, (NU - RAKET_ORD + 0.15) / 0.9, NU);   // färre ljuseffekter (Sanna 2026-12-02): bara svepet på "raket"
  const [mx, my] = R.tillVarld(RAKET.mitt);
  $('gnistor').innerHTML = '<g opacity="0.75">' + [[0, -1.0, -0.5], [0.15, 0.95, -0.25]].map(([d, a, b]) => silverGnista(mx + a * 330 * RS, my + b * 420 * RS, 22 * bump(RAKET_ORD + d, RAKET_ORD + d + 0.9, NU), 20 * (NU - RAKET_ORD))).join('') + '</g>';
  // kameran
  const nara = utsnitt('nara', { x: STA.katt, golv: GOLV, kropp: KH }, 0.5);
  // zoom (071-storyboard 2026-12-02 "more zoom effect"): långsam inåkning i varje bild, mjuk topp på "raket", stilla under hålet
  const T = zLugn(NU, [10.6]), VID = 1.1, VX = 800, VY = 490;   // helbilden: katten och raketen fyller bilden nu när vännerna är borta
  if (id === '02a') { const e = sm(kl((T - 11.8) / 1.4)); K = kamera(lerp(1, VID, e), lerp(960, VX, e), lerp(540, VY, e)); }   // hålet matchar ritintrot, sedan glider kameran in mot katten och raketen
  else if (id === '02b') K = kamera(nara[0], nara[1], nara[2]);
  else if (id === '03b') K = kamera(nara[0] * zIn(T, 18.3, 0.06), nara[1], nara[2]);   // en åkning på "silvrig raket"
  else if (id === '03a') K = kamera(1.2 * zIn(T, RAKET_ORD - 0.35, 0.08), 960, 455);   // en åkning på "raket"
  else K = kamera(VID, VX, VY);
  $('over').innerHTML = papperHal((NU - T0) / HAL_T);
}

// --- DEL 2: 05a–05e ---------------------------------------------------------------------------------------------------------------
const ID2 = [['05a', 41.0], ['05b', 47.6], ['05c', 52.0], ['05d', 56.4], ['05e', 59.9]];
const PEKA = 44.6, BOJ = [47.95, 48.4], GREPP = 48.4, SKED_ORD = 48.7, BLANK = 49.9, PEKA2 = 53.9, RING_ORD = 57.3, GLITTRAR = 58.4;
let SKED0, SKED_V0 = 0;   // skedens plats på filten = där tassen når när katten böjer sig (mäts i ready)
const bojPose = (L, b, armUpp = 0) => pos(L, { upp: -0.8 * b, rikt: 0.6 * b, strack: -0.04 * b, bred: 0.03 * b, armar: [8, lerp(8, 0, b) + armUpp] });
// Böjen som kaninens i 064 (bojOverkropp, Sanna 2026-12-02 "look at bunny snögubbe how bunny bend down"): överkroppen (kropp, öron,
// armar, svans) vrids runt höften (512, 800) och sjunker, benen och fötterna står kvar; benet på den lyfta sidan följer med en bit,
// så att roten ligger bakom kroppen. Samma transform på alla delar behåller fästena. v > 0 = mot höger (mot skeden).
function bojKatt(fig, b) { const v = 30 * b, k = Math.abs(v) / 30; if (k < 1e-4) return;
  fig.g.querySelectorAll('.katt > .kropp, .katt > [class^="ear-"], .katt > [class^="arm-"], .katt > .tail')
    .forEach(e => e.getAttribute('opacity') !== '0' && e.setAttribute('transform', `translate(0 ${(40 * k).toFixed(3)}) rotate(${v.toFixed(3)} 512 800) ${e.getAttribute('transform') || ''}`));
  fig.g.querySelectorAll(`.katt > .leg-${v < 0 ? 'r' : 'l'}`)
    .forEach(e => e.setAttribute('transform', `translate(${(14 * Math.sign(v) * k).toFixed(3)} ${(-32 * k).toFixed(3)}) ${e.getAttribute('transform') || ''}`)); }
function del2(id) {
  const L = F.ute.L, l = liv(0.5);
  // alla tittar runt på "Vad är silver?" (i takt, olika fas), sedan tittar de på skeden när hunden pekar
  const runt = (fas, a = 41.4, b = PEKA) => 0.7 * Math.sin(2 * Math.PI * (NU - a) / (4 * BEAT) + fas) * puls(a, a + 0.4, b - 0.3, b, NU);
  // katten: tittar runt, ner på skeden, böjer sig (tassen på skeden), rätar på sig och håller upp den högt; tittar på ringen sedan
  const b = puls(BOJ[0], BOJ[1], GREPP + 0.05, GREPP + 0.5, NU), hall = del(GREPP + 0.2, GREPP + 0.6, NU) * (1 - del(51.6, 52.0, NU));
  const glad = Math.max(del(GREPP + 0.2, GREPP + 0.5, NU) * (1 - del(52.2, 52.6, NU)), del(57.2, 57.6, NU));
  const tRing = del(PEKA2, PEKA2 + 0.4, NU);
  const f = { ...ans(L, 'nyfiken', 'jatteglad', glad), titt: [lerp(-4 * del(PEKA, PEKA + 0.3, NU), 10, tRing), 6 * del(PEKA, PEKA + 0.3, NU) * (1 - hall) * (1 - tRing)] };
  let P = b > 0.01 ? bojPose(L, b) : pos(L, { rikt: runt(0) + 0.5 * del(PEKA, PEKA + 0.3, NU) * (1 - tRing) + 0.8 * tRing, upp: -0.5 * del(PEKA, PEKA + 0.3, NU) * (1 - hall) * (1 - tRing) + 0.3 * hall, armar: [8, 8 + 95 * hall], strack: 0.03 * hall }, l);
  kattUte(STA.katt, GOLV, KS, f, P); bojKatt(F.ute, b);
  // svansen göms i hela 05b (klipp till klipp, så den aldrig försvinner mitt i bild): skeden i tassen gick framför den (Sanna 2026-12-02)
  F.ute.g.querySelectorAll('.tail').forEach(e => { e.style.visibility = id === '05b' ? 'hidden' : ''; });
  // skeden: ligger på filten tills tassen når den, följer sedan tassen; skaftet i tassen, skålen uppåt när den hålls upp
  let sp = SKED0, sv = SKED_V0;
  if (NU >= GREPP) { sp = tass(F.ute); sv = lerp(SKED_V0, -70 + 6 * Math.sin(NU * 2.2), del(GREPP, GREPP + 0.5, NU)); }
  const sb = bump(BLANK, BLANK + 0.9, NU);
  $('sked').innerHTML = `<g transform="translate(${f1(sp[0])} ${f1(sp[1])}) rotate(${f1(sv)})">${skedSvg(SKED_L, sb)}</g>`;
  $('sked').style.display = NU < 52.0 ? '' : 'none';
  // ringasken vid gräskanten: stängd tills 05d, locket öppnas strax före "ring", stenen blinkar på "glittrar"
  const lock = del(56.75, 57.2, NU), sg = bump(GLITTRAR, GLITTRAR + 0.9, NU);
  $('ring').innerHTML = `<g transform="translate(${RING_P[0]} ${RING_P[1]})">${ringasken(lock, sg)}</g>`;
  $('grasfram').innerHTML = `<ellipse cx="${RING_P[0] + 4}" cy="${RING_P[1] + 2}" rx="70" ry="7" fill="#000" opacity="0.1"/>`;   // skuggan, utanför kanten
  // hunden pekar på skeden (en arm, vänster), ugglan pekar med vingen på ringen
  const hp = puls(PEKA, PEKA + 0.3, 49.0, 49.4, NU), up = puls(PEKA2, PEKA2 + 0.3, 56.0, 56.4, NU);
  van('hund', STA.hund, KS, ans(F.hund.L, 'glad', 'jatteglad', del(GREPP + 0.3, GREPP + 0.6, NU)), { rikt: runt(1.7) - 0.8 * hp + 0.6 * puls(PEKA2, PEKA2 + 0.4, 56.0, 56.4, NU), upp: -0.3 * hp, luta: -1.5 * hp, armar: [8 + 50 * hp, 8] });
  van('uggla', STA.uggla, US, ans(F.uggla.L, 'glad', 'jatteglad', del(57.3, 57.6, NU)), { rikt: runt(3.4) - 0.6 * del(GREPP, GREPP + 0.4, NU) * (1 - up) + 0.8 * up, upp: -0.3 * up, luta: 1.5 * up, armar: [8, 8 + 60 * up] });
  glans(R, -1, NU);
  // gnistor: skeden på "blank", ringen på "glittrar"
  const [sx, sy] = NU >= GREPP ? [sp[0] + SKED_L * 0.75 * Math.cos(sv * Math.PI / 180), sp[1] + SKED_L * 0.75 * Math.sin(sv * Math.PI / 180)] : sp;
  $('gnistor').innerHTML = [[0, -1, -0.6], [0.12, 1, -0.2], [0.24, -0.4, 0.9]].map(([d, a, c]) => silverGnista(sx + a * 40, sy + c * 40, 13 * bump(BLANK + d, BLANK + d + 0.8, NU), 30 * NU)).join('')
    + [[0, -0.9, -4.6], [0.12, 0.95, -4.1], [0.24, 0.1, -5.4]].map(([d, a, c]) => silverGnista(RING_P[0] + a * RING_R, RING_P[1] + c * RING_R, 17 * bump(GLITTRAR + d, GLITTRAR + d + 0.8, NU), 30 * NU)).join('') + silverGnista(RING_P[0] - 4, RING_P[1] - 151, 26 * sg, 45 * NU);
  // kameran
  if (id === '05a') K = kamera(lerp(1.0, 1.04, del(41.0, 47.6, NU)), 960, 540);
  else if (id === '05b') { const [z, cx, cy] = utsnitt('halv', { x: (STA.katt + STA.hund) / 2, golv: GOLV, kropp: KH }, 0.5), p = del(47.6, 52.0, NU); K = kamera(z * (1 + 0.03 * p), cx, cy - 6 * p); }
  else if (id === '05c') { const [z, cx, cy] = utsnitt('halv', { x: 1600, golv: GOLV, kropp: KH }, 0.5, 2360), p = del(52.0, 56.4, NU); K = kamera(z * (1 + 0.03 * p), cx, cy); }
  else { const p = del(56.4, 59.9, NU); K = kamera(lerp(4.0, 4.2, p), RING_P[0], RING_P[1] - 72); }
  // klistermärkena (i bild): skeden på "sked", ringen på "ring"
  $('over').innerHTML = moln(1 - del(41.0, 41.8, NU), 'upp') + moln(del(59.9, 60.6, NU), 'ner')
    + klistermarke(NU, { x: 220, y: 195, d: 230, t0: SKED_ORD, t1: 51.95, bild: SKED_BILD, tilt: -5 })
    + klistermarke(NU, { x: 220, y: 195, d: 230, t0: RING_ORD, bild: RING_BILD, tilt: 4 });
}

// --- DEL 3: 10b–10c ---------------------------------------------------------------------------------------------------------------
const ID3 = [['10b', 163.0], ['10c', 168.5], ['10c2', 171.0]];   // 10c2: helbild, alla tre hela i bild vinkar 0,25 s isär (granskningen 2026-12-02)
const GX3 = 560, LAND = 165.6, UT = [168.5, 168.75], KLONK3 = 168.8, GA3 = [168.85, 169.95], VINK = 171.15;   // huvudet ner, ett slag (klonk), katten går ut bakom raketens vänstra sida
function del3(id) {
  const L = F.ute.L;
  // raketen sjunker ner ovanifrån och saktar in, landar mjukt, studsar en gång på fenorna
  const u = kl((NU - 163.0) / (LAND - 163.0)), y = lerp(-520, RF[1], 1 - Math.pow(1 - u, 3)), studs = 1 - 0.05 * bump(LAND, LAND + 0.25, NU) + 0.025 * bump(LAND + 0.25, LAND + 0.55, NU);
  stallRaket(R, RF[0] + 30 * (1 - u), y, 4 * (1 - sm(u)), RS, studs);
  const nz = R.tillVarld(RAKET.munstycke), len = 90 * (1 - del(LAND - 0.5, LAND, NU));
  let rok = laga(nz[0], nz[1] - 6, 4 * (1 - sm(u)), len, NU);
  for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (NU - LAND + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF[0] + dx * (60 + 230 * sm(q)), RF[1] - 10 - 40 * sm(q), 28 + 46 * sm(q), 1 - sm((q - 0.5) / 0.5)); }
  $('rok').innerHTML = rok;
  // katten: i fönstret, glad; huvudet sjunker ner ur fönstret, klonk, katten går ut bakom raketen och vinkar
  const f = ans(L, 'glad', 'jatteglad', del(LAND, LAND + 0.4, NU));
  if (NU < GA3[0]) kattInne(-230 * del(UT[0], UT[1], NU), KATT_I.k, f, pos(L, { rikt: -0.3, oron: [-5, -5] }, liv(0.5)), false);
  else if (NU < GA3[1]) kattGar(RF[0] - 100, GX3, GA3[0], GA3[1], f);   // börjar precis innanför skrovets kant (dold), så att pausen blir kort
  else kattUte(GX3, GOLV, KS, f, pos(L, { rikt: -0.5 * (1 - del(GA3[1], GA3[1] + 0.4, NU)) + 0.3 * del(170.75, 171.0, NU), armar: [8 + vink(VINK, 172.9), 8] }, liv(0.5)));
  // hunden och ugglan vinkar när raketen har landat (0,25 s isär), och igen när katten är ute
  van('hund', STA.hund, KS, ans(F.hund.L, 'glad', 'jatteglad', del(LAND, LAND + 0.3, NU)), { rikt: -0.4, upp: 0.8 * (1 - u), armar: [8 + Math.max(vink(LAND + 0.3, 168.0), vink(VINK + 0.25, 172.9)), 8] });
  van('uggla', STA.uggla, US, ans(F.uggla.L, 'glad', 'jatteglad', del(LAND + 0.25, LAND + 0.55, NU)), { rikt: -0.4, upp: 0.8 * (1 - u), armar: [8 + Math.max(vink(LAND + 0.55, 168.0), vink(VINK + 0.5, 172.9)), 8] });
  [F.ute, F.inne, F.bak].forEach(fg => fg && fg.g.style.display !== 'none' && ringTass(fg));   // ringen från månen sitter kvar på högertassen
  glans(R, -1, NU);   // inget svep efter landningen (inget ord, färre ljuseffekter)
  // 10a → 10b: silverspåret (slutet/silverspar.js) öppnar sig från vänster över kullen 163,0–163,9; raketen är ovanför bilden då
  $('over').innerHTML = NU < 163.9 && window.silverspar ? silverspar(NU - 163.0) : '';
  const T = zLugn(NU, [163.0]);   // stilla under silverspåret
  if (id === '10b') K = kamera(1, 960, 540);
  else if (id === '10c') K = kamera(1.5, 630, 545);   // halvnära katten och raketen; hunden helt utanför till höger
  else K = kamera(1, 1000, 540);   // helbild: alla tre hela i bild
}

// --- DEL 4: 05a–05e på månen (Sanna 2026-12-02: "05a–05d på månens yta, katten ensam i hjälm, skedpicknick, ringasken i en krater") --
// Ersätter hemma (DEL 2). Raketen landar på den grå månytan, katten skuttar ut i en rund rymdhjälm med en rulle filt, lägger ner den och
// rullar ut den (koppen med skeden kommer fram ur rullen), sätter sig på filten, tar upp skeden ur koppen (klistermärke på "sked", glans
// på "blank") och ställer tillbaka den, något glittrar i kratern, katten tittar och pekar med en arm, asken i kratern öppnas (detalj).
// granskningen 2026-12-02: helbilden närmare när katten kliver ut (05a2, katten ca 40 %), klipp till kratern på "där" (05c2), reaktion i närbild
// efter "glittrar så" (05r, förvånad → glad), sedan starten (05e) fram till det hårda klippet på 60,6
const DAR = 55.7, PEK4 = DAR - 0.6;   // armen uppe på "Titta", klippet på "där"   // "Titta där!": "där" ca 55,7 (whisper, ±0,3)
const ID4 = [['05a', 41.0], ['05a2', 43.5], ['05b', 47.6], ['05c', 52.0], ['05c2', DAR], ['05d', 56.75], ['05r', 58.85], ['05f', 60.048], ['05g', 62.256]];   // 05e (starten) borttagen; 05f–05g: katten tar ringen och sätter den på tassen (Sanna 2026-12-02), klippen på slagen
const LAND4 = 43.0, UT4 = [43.2, 43.4], KLONK4 = 43.42, HOPP4 = [43.45, 44.85],   // HOPP4: går ut bakom raketens högra sida med rullen
      BOJ_PUT = [45.4, 45.7], SLAPP_PUT = 45.75, RULL = [45.9, 46.65], HOPP_SIT = [46.8, 47.25];
const SLAPP = 51.5, BOJ_IN = [51.1, 51.5], GLITTER = 52.6, START4 = 60.0;
const KX_SIT = 1000, YB = GOLV + 2, RR = 30;          // katten sitter vid 1000; filtens mittlinje; rullens radie (världens px)
const KRATER = [1600, 925];                            // kraterns mitt: asken står på botten, främre kanten ritas framför askens fot
// ringen (Sanna 2026-12-02 "cat putting ring on tass"): reser sig 60,05, skuttar över koppen till kraterns vänstra kant, böjer sig, tassen når ringens
// vänsterkant på slaget 61,704 (ringen följer tassen och glider upp till handleden), håller upp tassen, glimt och vicka i takt (05g) till kritövergången, klippet 64,464
const RNARA = 62.256, RGLANS = 62.85,   // glimten toppar på "glittrar" (63,2, refräng 2:s första rad)
      RSTA = 60.048, RHOPP = [60.35, 61.152], RKONT = 61.704, RLYFT = [61.75, 62.2], RB = 0.85, RA = 35, RUPP = 45;
let KX_RING, RING_L0;
let KX_PUT, PUT_D, CUP_X, CUPO, XL, XR, BS = 1, BP = 1;                // mäts i ready (tassen i böjen)
const SITT = s => ({ ben: [40 * s, 40 * s], benY: [-40 * s, -40 * s], sank: 48 * s, bred: 0.03 * s });
const bojO = b => ({ upp: -0.8 * b, rikt: 0.6 * b, strack: -0.04 * b, bred: 0.03 * b, armar: [8, lerp(8, 0, b)] });
// hjälmen (HJALM, hjalm(fig)) ligger i saker.js, så att refräng 2 har samma hjälm
// en punkt i världen → en grupps egna koordinater (rullen i fönstret, i raketen eller på marken)
const tillGrupp = g => { const m = $('kamera').getScreenCTM().inverse().multiply(g.getScreenCTM()).inverse(); return `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(v => v.toFixed(5)).join(' ')})`; };
// filtrullen sedd från änden (rullar åt höger, spiralen snurrar): blå med krämvita ränder, som filten
const FILT = '#7FB3E8', RAND = '#FFF6E0';
const rulle = (x, y, r, rot) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})"><circle r="${f1(r)}" fill="${FILT}"/><circle r="${f1(r * 0.72)}" fill="${RAND}"/><circle r="${f1(r * 0.58)}" fill="${FILT}"/><circle r="${f1(r * 0.3)}" fill="${RAND}"/><circle r="${f1(r * 0.17)}" fill="${FILT}"/>
  <path d="M${f1(-r * 0.12)} ${f1(-r * 0.98)}L${f1(r * 0.12)} ${f1(-r * 0.98)}L${f1(r * 0.08)} ${f1(-r * 0.2)}L${f1(-r * 0.08)} ${f1(-r * 0.2)}Z" fill="${RAND}" opacity="0.9"/></g>`;
const filt = (x0, x1) => x1 - x0 < 2 ? '' : `<path d="M${f1(x0 + 12)} ${YB - 24} L${f1(x1 - 8)} ${YB - 24} L${f1(x1 + 8)} ${YB + 26} L${f1(x0 - 10)} ${YB + 26} Z" fill="${FILT}"/>
  ${[1, 2, 3, 4].map(k => { const x = x0 + k * 70; return x < x1 - 10 ? `<path d="M${f1(x - 4)} ${YB - 23} L${f1(x + 4)} ${YB - 23} L${f1(x + 10)} ${YB + 25} L${f1(x)} ${YB + 25} Z" fill="${RAND}" opacity="0.8"/>` : ''; }).join('')}
  <path d="M${f1(x0 + 2)} ${YB - 2} L${f1(x1 - 1)} ${YB - 2} L${f1(x1 + 1)} ${YB + 6} L${f1(x0)} ${YB + 6} Z" fill="${RAND}" opacity="0.8"/>`;
// koppen: gul, öra till höger; bak = insidan (bakom skeden), fram = kroppen (framför skeden). (x, y) = öppningens mitt, s = skala (dyker upp)
const KOPP = { b: 66, h: 52 };
const kopp = (x, y, s, bak) => { if (s < 0.01) return ''; const w = KOPP.b / 2, h = KOPP.h, t = `translate(${f1(x)} ${f1(y + h)}) scale(${f1(s)}) translate(0 ${-h})`;
  return bak ? `<g transform="${t}"><ellipse cx="0" cy="0" rx="${w}" ry="9" fill="#F2C14E"/><ellipse cx="0" cy="1" rx="${w - 6}" ry="6" fill="#B9852A"/></g>`
    : `<g transform="${t}"><path d="M${w + 2} 12 Q${w + 24} 10 ${w + 22} 26 Q${w + 20} 40 ${w - 2} 38 L${w - 2} 31 Q${w + 12} 32 ${w + 13} 25 Q${w + 13} 18 ${w + 1} 19 Z" fill="#E0A93A"/>
      <path d="M${-w} 0 Q0 10 ${w} 0 L${w - 6} ${h - 8} Q${w - 7} ${h} ${w - 15} ${h} L${-w + 15} ${h} Q${-w + 7} ${h} ${-w + 6} ${h - 8} Z" fill="#F2C14E"/>
      <path d="M${-w + 3} 12 Q0 21 ${w - 3} 12 L${w - 4} 19 Q0 28 ${-w + 4} 19 Z" fill="#FBE3A0"/><path d="M${-w + 12} 26 L${-w + 18} 26 L${-w + 20} ${h - 8} L${-w + 14} ${h - 8} Z" fill="#fff" opacity="0.5"/></g>`; };
// månytan: horisont med mjuka kullar, några stora mjuka kratrar, jorden i himlen. Allt fyllda former med kritkorn.
function manytan() {
  const korn = `<filter id="mankorn" x="-0.05" y="-0.05" width="1.1" height="1.1"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.4 0.62"/><feComposite in2="SourceAlpha" operator="in" result="k"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="k"/></feMerge></filter>
    <clipPath id="jordklipp"><circle cx="1560" cy="140" r="70"/></clipPath>`;
  const hor = (y0, a, f, ff) => `M-400 1300 L-400 ${y0} ` + Array.from({ length: 33 }, (_, i) => { const x = -400 + i * 90; return `L${x} ${f1(y0 + a * Math.sin(x * f + ff) + 0.5 * a * Math.sin(x * f * 2.3 + 1))}`; }).join(' ') + ' L2520 1300 Z';
  const krater = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx * 1.12}" ry="${ry * 1.25}" fill="#D3D6DF"/><ellipse cx="${x}" cy="${y + ry * 0.1}" rx="${rx}" ry="${ry}" fill="#A2A7B6"/>
    <path d="M${x - rx} ${y + ry * 0.1} A${rx} ${ry} 0 0 0 ${x + rx} ${y + ry * 0.1} L${x + rx * 0.9} ${y + ry * 0.25} A${rx * 0.9} ${ry * 0.8} 0 0 1 ${x - rx * 0.9} ${y + ry * 0.25} Z" fill="#E2E4EA"/>`;
  const streck = Array.from({ length: 70 }, (_, k) => { const x = -300 + slump(k * 1.7) * 2500, y = 660 + slump(k * 2.9) * 420, l = 30 + 40 * slump(k * 5.3); return `<path d="M${f1(x)} ${f1(y)}l${f1(l)} ${f1(-l * 0.28)}l1 4l${f1(-l)} ${f1(l * 0.28)}Z" fill="#fff" opacity="0.16"/>`; }).join('');
  const jorden = `<circle cx="1560" cy="140" r="77" fill="#fff"/><g clip-path="url(#jordklipp)"><circle cx="1560" cy="140" r="70" fill="#4C9BE6"/>
    <path d="M1505 90 Q1540 75 1560 100 Q1575 125 1545 140 Q1520 155 1500 135 Z" fill="#6CC66B"/><path d="M1575 155 Q1610 140 1625 165 Q1615 200 1585 195 Q1565 180 1575 155 Z" fill="#6CC66B"/>
    <path d="M1590 80 Q1610 75 1620 90 Q1605 100 1590 92 Z" fill="#6CC66B"/><ellipse cx="1545" cy="185" rx="30" ry="7" fill="#fff" opacity="0.7"/><ellipse cx="1600" cy="115" rx="22" ry="5" fill="#fff" opacity="0.6"/>
    <path d="M1500 140 A62 62 0 0 1 1560 78 L1560 86 A54 54 0 0 0 1508 140 Z" fill="#fff" opacity="0.35"/></g>`;
  return `<defs>${korn}</defs><image href="/assets/bakgrunder/stjarnhimlen/kod-rymd.jpg" x="-260" y="-230" width="2440" height="1362" preserveAspectRatio="none"/>${jorden}
    <g filter="url(#mankorn)"><path d="${hor(640, 14, 0.004, 0.5)}" fill="#D9DCE4"/><path d="${hor(690, 10, 0.006, 2.1)}" fill="#C4C8D3"/>
    ${krater(250, 760, 170, 26)}${krater(1240, 712, 110, 16)}${krater(1900, 780, 150, 24)}${krater(720, 1040, 200, 32)}${streck}</g>`;
}
const KR_BAK = () => { const [x, y] = KRATER; return `<g filter="url(#mankorn)"><ellipse cx="${x}" cy="${y}" rx="205" ry="56" fill="#D3D6DF"/><ellipse cx="${x}" cy="${y + 4}" rx="180" ry="42" fill="#A2A7B6"/></g>`; };
const KR_FRAM = () => { const [x, y] = KRATER; return `<g filter="url(#mankorn)"><path d="M${x - 205} ${y + 2} Q${x} ${y - 30} ${x + 205} ${y + 2} A205 56 0 0 1 ${x - 205} ${y + 2} Z" fill="#E2E4EA"/>
  <path d="M${x - 190} ${y + 4} Q${x} ${y - 26} ${x + 190} ${y + 4} L${x + 190} ${y + 10} Q${x} ${y - 18} ${x - 190} ${y + 10} Z" fill="#fff" opacity="0.45"/></g>`; };   // främre kanten höjer sig: täcker askens nedre halva
const ASK_P = () => [KRATER[0], KRATER[1] + 30];   // askens fot på kraterns botten (främre kanten täcker de nedersta pixlarna)
function del4(id) {
  const L = F.ute.L;
  // raketen sjunker ner ur rymden och landar mjukt (som landningen i DEL 3), damm i stället för gräs
  const u = kl((NU - 41.6) / (LAND4 - 41.6)),   // granskning-dramatik D9: snurran öppnas mot tom månyta, raketen sjunker in uppifrån 41,6–43,0
    y = lerp(-520, RF[1], 1 - Math.pow(1 - u, 3)), studs = 1 - 0.05 * bump(LAND4, LAND4 + 0.25, NU) + 0.025 * bump(LAND4 + 0.25, LAND4 + 0.55, NU);
  // 05e (storyboard: starten från månen, sista biten av scenen): katten är tillbaka i fönstret, raketen hukar, sträcker sig och lyfter
  const lyft = del(START4 + 0.12, T1, NU) ** 1.3,   // hårt klipp på 60,6 mitt i lyftet: raketen stiger hela vägen fram till klippet
    huk = puls(START4, START4 + 0.06, START4 + 0.08, START4 + 0.16, NU), str = bump(START4 + 0.12, START4 + 0.45, NU);
  if (id === '05e') stallRaket(R, RF[0], RF[1] - 380 * lyft, 0, RS, 1 - 0.07 * huk + 0.05 * str); else stallRaket(R, RF[0] + 30 * (1 - u), y, 4 * (1 - sm(u)), RS, studs);
  const nz = R.tillVarld(RAKET.munstycke);
  let rok = laga(nz[0], nz[1] - 6, 4 * (1 - sm(u)), 90 * (1 - del(LAND4 - 0.5, LAND4, NU)) + (id === '05e' ? 110 * del(START4 + 0.02, START4 + 0.15, NU) : 0), NU);
  for (const [k, dx] of [[0, -1], [1, 1], [2, -0.5]]) { const q = (NU - START4 - 0.05 - 0.06 * k) / 0.8; if (q > 0 && q < 1) rok += puff(RF[0] + dx * (60 + 200 * sm(q)), RF[1] - 10 - 30 * sm(q), 26 + 40 * sm(q), 1 - sm((q - 0.5) / 0.5)); }
  for (const [k, dx] of [[0, -1], [1, 1], [2, -0.4], [3, 0.5]]) { const q = (NU - LAND4 + 0.1 - 0.1 * k) / 2.0; if (q > 0 && q < 1) rok += puff(RF[0] + dx * (60 + 230 * sm(q)), RF[1] - 10 - 40 * sm(q), 28 + 46 * sm(q), 1 - sm((q - 0.5) / 0.5)); }
  $('rok').innerHTML = rok;
  // raketens skugga på marken: växer medan raketen kommer ner, krymper när den lyfter
  const sk = sm(del(41.3, LAND4, NU)) * (id === '05e' ? 1 - 0.8 * lyft : 1);
  $('kraterbak').innerHTML = KR_BAK() + (sk > 0.01 ? `<ellipse cx="${RF[0]}" cy="${RF[1] - 6}" rx="${f1(250 * (0.35 + 0.65 * sk))}" ry="${f1(22 * (0.35 + 0.65 * sk))}" fill="#5E6375" opacity="${f1(0.3 * sk)}"/>` : '');
  // katten
  const glad0 = del(LAND4, LAND4 + 0.4, NU);
  let f = ans(L, 'glad', 'jatteglad', glad0), holl = 0, ute = true, P, b = 0;
  const s = del(HOPP_SIT[1] - 0.1, HOPP_SIT[1] + 0.25, NU);   // sitter på filten
  let fig = F.ute, grp = R.over;
  if (id === '05e') { ute = false; fig = F.inne; grp = R.inne; kattInne(-150 * (1 - del(START4, START4 + 0.3, NU)) ** 3 + 6 * bump(START4 + 0.28, START4 + 0.48, NU),   // M7: glider upp 0,3 s med ease-out
      KATT_I.k, ans(L, 'glad', 'jatteglad', 1), pos(L, { rikt: 0.2, armar: [8 + 40 * del(START4 + 0.05, T1, NU), 8 + 40 * del(START4 + 0.05, T1, NU)], oron: [-4, -4] }, liv(0.5)), false); }   // ombord under närbilden (05r)
  else if (NU < HOPP4[0]) { ute = false; fig = F.inne; grp = R.inne; kattInne(-230 * del(UT4[0], UT4[1], NU), KATT_I.k, f, pos(L, { rikt: 0.3, oron: [-3, -3] }, liv(0.5)), false); holl = 1; }
  else if (NU < HOPP4[1]) { [fig, grp] = kattGar(RF[0] + 60, KX_PUT, HOPP4[0], HOPP4[1], f, { upp: 0 }, true); holl = 1; }   // går ut bakom raketen med rullen, långa mjuka steg (månen)
  else if (NU < HOPP_SIT[0]) {
    // landar, tittar på platsen för filten, böjer sig och lägger ner rullen, rätar på sig och tittar på när den rullar ut
    const land = 0; b = BP * puls(BOJ_PUT[0], BOJ_PUT[1], SLAPP_PUT + 0.05, SLAPP_PUT + 0.4, NU);
    const titt = del(44.75, 45.05, NU), kul = del(46.2, 46.5, NU);
    f = { ...ans(L, 'nyfiken', 'jatteglad', Math.max(0.6 * glad0 * (1 - titt), kul)), titt: [8 * titt, 6 * titt * (1 - kul)] };
    P = b > 0.01 ? pos(L, bojO(b)) : pos(L, { rikt: 0.6 * titt, upp: -0.4 * titt * (1 - kul), strack: -0.06 * land, bred: 0.04 * land }, liv(0.5));
    kattUte(KX_PUT, GOLV, KS, f, P); bojKatt(F.ute, b > 0.01 ? b : -0.6 * land); holl = NU < SLAPP_PUT ? 1 : 0;
  } else if (NU >= RSTA) {
    // ringen: reser sig från filten, ett stort skutt över koppen, böjer sig mot asken, tassen når ringen, rätar på sig med ringen på tassen
    const s0 = 1 - del(RSTA, RSTA + 0.28, NU), q = kl((NU - RHOPP[0]) / (RHOPP[1] - RHOPP[0])), x = lerp(KX_SIT, KX_RING, sm(q)), hopp = -140 * Math.sin(Math.PI * q);
    const nar = del(RKONT - 0.5, RKONT - 0.04, NU), upp = sm(del(RLYFT[0], RLYFT[1], NU)), landa = bump(RHOPP[1] - 0.02, RHOPP[1] + 0.25, NU);
    b = RB * sm(nar) * (1 - upp);
    const SV = -40 * sm(del(RSTA, RHOPP[1], NU));   // svansen svänger undan åt vänster, bort från asken
    const vick = id === '05g' ? 7 * Math.sin(2 * Math.PI * (NU - RNARA) / BEAT) * del(RNARA + 0.1, RNARA + 0.3, NU) : 0;   // vickar tassen i takt
    const a = b > 0.01 ? lerp(8, RA, sm(nar)) : 8, aUpp = lerp(RA, RUPP, upp) + vick;
    f = { ...ans(L, 'glad', 'jatteglad', id === '05g' ? 0.3 + 0.7 * bump(RGLANS + 0.15, RGLANS + 0.85, NU) : 0.6 + 0.4 * upp), titt: [10 * (1 - upp) + 12 * upp, 8 * nar * (1 - upp) + 6 * upp] };   // 05g: tittar på ringen, kniper ihop av glädje på glimten
    P = b > 0.01 ? pos(L, { ...bojO(b), armar: [8, upp > 0 ? aUpp : a], svans: SV })
      : pos(L, { ...SITT(s0), rikt: 0.45 + 0.15 * upp, upp: -0.2 * nar + 0.35 * upp, armar: [8, upp > 0 ? aUpp : a], svans: SV, lyft: hopp + 14 * landa, strack: -0.05 * landa, bred: 0.04 * landa }, q > 0 && q < 1 ? {} : liv(0.4));
    kattUte(x, GOLV, KS, f, P); bojKatt(F.ute, b);
    if (NU >= RKONT) ringTass(F.ute, sm(del(RLYFT[0] + 0.05, RLYFT[1], NU)), RING_L0, bump(RGLANS, RGLANS + 0.7, NU));
  } else {
    // skuttar upp på filten och sätter sig; 05b: böjer sig mot koppen, tar skeden, håller upp den, ställer tillbaka den; 05c: tittar och pekar
    const q = kl((NU - HOPP_SIT[0]) / (HOPP_SIT[1] - HOPP_SIT[0])), x = lerp(KX_PUT, KX_SIT, sm(q)), lyft = -70 * Math.sin(Math.PI * q);
    b = BS * Math.max(puls(BOJ[0], BOJ[1], GREPP + 0.05, GREPP + 0.5, NU), puls(BOJ_IN[0], BOJ_IN[1], SLAPP + 0.05, SLAPP + 0.45, NU));
    const hall = del(GREPP + 0.2, GREPP + 0.6, NU) * (1 - del(BOJ_IN[0] - 0.3, BOJ_IN[0], NU)), tRing = del(53.2, 53.6, NU), pek = puls(PEK4, PEK4 + 0.3, 56.3, 56.6, NU);
    const glad = Math.max(1 - del(47.3, 47.6, NU), del(GREPP + 0.2, GREPP + 0.5, NU) * (1 - del(BOJ_IN[1], 52.2, NU)), del(57.2, 57.6, NU));
    const forv = puls(GLITTER, GLITTER + 0.3, 53.6, 54.0, NU);
    f = { ...ans(L, 'nyfiken', 'jatteglad', glad), titt: [lerp(4, 10, tRing), lerp(5 * (1 - hall), -2, tRing)] };
    if (forv > 0) f = ans(L, 'nyfiken', 'forvanad', forv) && { ...ans(L, 'nyfiken', 'forvanad', forv), titt: f.titt };
    const rea = id === '05r', rg = del(59.3, 59.6, NU);   // reaktionen: förvånad (stora ögon) → glad, tittar mot oss
    if (rea) f = ans(L, 'forvanad', 'jatteglad', rg);
    const vila = 8 + 14 * s;   // sittande: tassen en bit ovanför skedens skaft, så att den inte ser ut att hålla skeden när den inte gör det
    const o = b > 0.01 ? { ...bojO(b), armar: [8, lerp(vila, lerp(8, 0, BS), b / BS)] } : { rikt: 0.3 + 0.5 * tRing, upp: -0.3 * (1 - hall) * (1 - tRing) + 0.3 * hall + 0.1 * tRing, armar: [8, lerp(vila + 95 * hall, 58, pek)], strack: 0.03 * hall, luta: 6 * pek };   // pekar rakt mot kratern: armen ut förbi hjälmen, inte upp bakom den
    if (rea) Object.assign(o, { rikt: 0.05, upp: 0.1 * (1 - rg), armar: [8 + 28 * rg, vila + 28 * rg], luta: 0 });
    P = pos(L, { ...o, ...SITT(s), bred: (o.bred || 0) + 0.03 * s, lyft: lyft - (rea ? 16 * bump(59.95, 60.4, NU) : 0) }, q >= 1 ? liv(0.5) : {});   // rea: ett litet glädjehopp innan klippet
    kattUte(x, GOLV, KS, f, P); bojKatt(F.ute, b);
  }
  F.ute.g.querySelectorAll('.tail').forEach(e => { e.style.visibility = ['05b', '05c', '05f', '05g'].includes(id) ? 'hidden' : ''; });   // skeden i tassen (05b) och pekarmen (05c) gick framför svansen (som hemma)
  // rullen: i tassen (i fönstret klipps den av fönstret), faller ner på marken när den släpps, rullar ut filten åt höger
  [R.over, R.inne, R.bak].forEach(g => g.querySelectorAll('.rullen').forEach(e => e.remove()));
  const rU = del(RULL[0], RULL[1], NU), rx = lerp(XL + RR, XR, rU), rr = RR * Math.sqrt(1 - 0.75 * rU);
  if (holl) { const [px, py] = tass(fig), m = $('kamera').getCTM().inverse().multiply(fig.g.getCTM()), sk = Math.hypot(m.a, m.b) / KS; 
    grp.insertAdjacentHTML('beforeend', `<g class="rullen" transform="${tillGrupp(grp)}">${rulle(px + 0.55 * RR * sk, py, RR * sk, 0)}</g>`); $('rulle').innerHTML = ''; }
  else { const fall = del(SLAPP_PUT, RULL[0], NU), y0 = PUT_D[1], yy = rU > 0 ? YB - rr : lerp(y0, YB - RR, fall * fall);
    $('rulle').innerHTML = rU >= 1 ? '' : `<g opacity="${f1(1 - del(0.85, 1, rU))}">${rulle(rU > 0 ? rx : lerp(PUT_D[0], XL + RR, fall), yy, rr, (rx - XL - RR) / rr * 57.3)}</g>`; }
  $('filt').innerHTML = rU > 0 ? filt(XL, rU >= 1 ? XR : rx) : '';
  // koppen dyker upp ur rullen när den rullar förbi (studs), skeden står i den
  const pop = kl((NU - (RULL[0] + (CUP_X - XL - RR) / (XR - XL - RR) * (RULL[1] - RULL[0]))) / 0.35), ps = pop <= 0 ? 0 : 1 + 0.25 * Math.exp(-pop * 5) * Math.sin(pop * 14) - (pop < 0.3 ? 1 - pop / 0.3 : 0) * 0.9;
  $('koppbak').innerHTML = kopp(CUPO[0], CUPO[1], ps, true); $('koppfram').innerHTML = kopp(CUPO[0], CUPO[1], ps, false);
  // skeden: står i koppen (skålen pekar genom öppningen) tills tassen tar den, följer tassen; utanför koppen vrids skålen uppåt
  const haller = NU >= GREPP && NU < SLAPP, sp = haller ? tass(F.ute) : SKED0;
  const d = Math.hypot(CUPO[0] - sp[0], CUPO[1] + 30 - sp[1]), vIn = Math.atan2(CUPO[1] + 30 - sp[1], CUPO[0] - sp[0]) * 57.3, sv = lerp(vIn, -70 + 6 * Math.sin(NU * 2.2), del(SKED_L * 1.0, SKED_L * 1.0 + 60, d));
  const sb = bump(BLANK, BLANK + 0.9, NU);
  $('sked').innerHTML = ps > 0.6 ? `<g transform="translate(${f1(sp[0])} ${f1(sp[1])}) rotate(${f1(sv)})">${skedSvg(SKED_L, sb)}</g>` : '';
  // ringasken i kratern: stängd, låset glimtar i 05c, locket öppnas strax före "ring", stenen blinkar på "glittrar"
  const [ax, ay] = ASK_P(), lock = del(RING_ORD - 0.35, RING_ORD + 0.45, NU), sg = bump(GLITTRAR - 0.25, GLITTRAR + 0.65, NU);   // M6: locket 0,4 s på "ring"; gnistskuren på "glittrar", inte efter
  const fram = 1 - (1 - del(DAR, DAR + 0.5, NU)) ** 3 - 0.05 * bump(DAR + 0.45, DAR + 0.8, NU);   // asken helt nere i kratern tills "där", reser sig sedan bakom främre kanten
  $('ring').innerHTML = `<clipPath id="kraterklipp"><rect x="${KRATER[0] - 205}" y="-2000" width="410" height="${KRATER[1] + 2006}"/></clipPath>
    <g clip-path="url(#kraterklipp)"><g transform="translate(${ax} ${f1(ay + 240 * (1 - fram))})">${ringasken(lock, sg, 'ak', NU < RKONT)}</g></g>`;
  glans(R, -1, NU);   // inget svep efter landningen (inget ord, färre ljuseffekter)
  const [sx, sy] = haller ? [sp[0] + SKED_L * 0.75 * Math.cos(sv / 57.3), sp[1] + SKED_L * 0.75 * Math.sin(sv / 57.3)] : sp;
  // färre ljuseffekter (Sanna 2026-12-02): två gnistor per ord i stället för tre–fyra, mindre, 75 % opacitet
  $('gnistor').innerHTML = '<g opacity="0.75">' + [[0, -1, -0.6], [0.15, 1, -0.2]].map(([dd, a, c]) => silverGnista(sx + a * 40, sy + c * 40, 10 * bump(BLANK + dd, BLANK + dd + 0.8, NU), 30 * NU)).join('')
    + [[0, -0.9, -1.6], [0.45, 0.8, -2.3]].map(([dd, a, c]) => silverGnista(ax + a * 60, ay + c * 30, 18 * bump(GLITTER + dd, GLITTER + dd + 0.7, NU), 30 * NU)).join('')
    + [[0, -0.9, -4.6], [0.15, 0.95, -4.1]].map(([dd, a, c]) => silverGnista(ax + a * RING_R, ay + c * RING_R, 12 * bump(GLITTRAR - 0.25 + dd, GLITTRAR + 0.55 + dd, NU), 30 * NU)).join('')
    + [[0, -0.72, -0.6], [0.3, 0.68, -0.9]].map(([dd, a, c]) => silverGnista(KRATER[0] + a * 205, KRATER[1] + c * 30, 26 * bump(PEK4 + dd, PEK4 + dd + 0.9, NU), 30 * NU)).join('')   // D2: två gnistor i kraterkanten på "Titta" + silverGnista(ax - 4, ay - 151, 17 * sg, 45 * NU) + '</g>';
  // kameran
  // zoom (071-storyboard 2026-12-02): månen öppnas utzoomad efter kritövergången (42,2), inåkning i varje bild, toppar på saken och "glittrar"
  const T = zLugn(NU, [41.0, 64.464]);
  if (id === '05a') K = kamera(1, 960, 540);   // stilla bild: raketen kommer ner i den (D9)
  else if (id === '05a2') K = kamera(1.28, 750, 601);   // klipp på klonken: raketen, katten och filten, katten ca 40 % (bildutsnitt.md)
  else if (id === '05b') { const [z, cx, cy] = utsnitt('halv', { x: (KX_SIT + CUP_X) / 2, golv: GOLV, kropp: KH }, 0.5), p = del(47.6, 52.0, NU); K = kamera(z * zIn(T, SKED_ORD - 0.35, 0.08), cx, cy); }   // en åkning på "sked"
  else if (id === '05c') K = kamera(1.32, 1350, 660);   // katten ca 50 % och kratern, raketen helt utanför till vänster (M4)
  else if (id === '05c2') K = kamera(2.1 * (1 + 0.1 * sm(del(DAR, 56.75, NU))), 1715, 800);   // halvnära mot kratern (asken reser sig), katten helt utanför till vänster, inom månytans bild (x < 2180)
  else if (id === '05r') K = kamera(2.4, KX_SIT, 700);
  else if (id === '05f') K = kamera(1.32, 1350, 660);   // som 05c: filten, koppen och kratern, raketen utanför
  else if (id === '05g') K = kamera(3.2, KX_RING + 60, 705);   // närbild: ansiktet och tassen med ringen   // närbild: hela hjälmen och ansiktet
  else if (id === '05d') K = kamera(4.0 * zIn(T, GLITTRAR - 0.35, 0.06), ax, ay - 72);   // en åkning på "glittrar"
  else K = kamera(1.0, 960, 540 - 140 * lyft);   // 05e: kameran följer raketen uppåt en bit
  $('over').innerHTML = '';   // inga moln (kritövergångar vid skarvarna) och inga klistermärken på "sked"/"ring" (Sanna 2026-12-02): skeden blänker, asken öppnas
}
async function klarMane() {
  $('himmel').innerHTML = manytan(); $('kraterbak').innerHTML = KR_BAK(); $('kraterfram').innerHTML = KR_FRAM();
  R = byggRaket($('raket'));
  F = { inne: ny('katt', R.inne), ute: ny('katt', R.over) };
  F.inne.g.classList.add('i-fonstret');
  byggBak(); R.bak = R.g.querySelector('.bak');
  hjalm(F.inne); hjalm(F.ute); hjalm(F.bak);
  for (const n of ['sked', 'ring', 'koppbak', 'koppfram', 'rulle']) window.kant?.lagg($(n), { andel: 0.01 });
  stallRaket(R, RF[0], RF[1], 0, RS); K = kamera(1, 960, 540);
  // skeden: där tassen når när katten sitter vid KX_SIT och böjer sig helt; koppens öppning under den
  // böjen så djup att tassen når skedens skaft (y ca YB − 102, koppen står då på filten), inte ner i marken
  const sok = (mal, f) => { let bast = [9e9, 1, null]; for (let b = 0.2; b <= 1.001; b += 0.025) { const t = f(b); if (Math.abs(t[1] - mal) < bast[0]) bast = [Math.abs(t[1] - mal), b, t]; } return bast.slice(1); };
  [BS, SKED0] = sok(YB - 102, b => { kattUte(KX_SIT, GOLV, KS, ans(F.ute.L, 'glad', 'glad', 0), pos(F.ute.L, { ...bojO(b), ...SITT(1), bred: 0.03 + 0.03 * b })); bojKatt(F.ute, b); return tass(F.ute); });
  CUPO = [SKED0[0] + 6, SKED0[1] + 0.55 * SKED_L]; CUP_X = CUPO[0];
  // rullen: där tassen når när katten står och böjer sig; filten börjar där
  let t0; [BP, t0] = sok(YB - RR, b => { kattUte(0, GOLV, KS, ans(F.ute.L, 'glad', 'glad', 0), pos(F.ute.L, bojO(b))); bojKatt(F.ute, b); return tass(F.ute); });
  XL = KX_SIT - 190; XR = CUP_X + 120; KX_PUT = XL + RR - t0[0] - 0.55 * RR; PUT_D = [XL + RR, t0[1]];
  // ringen: där katten står så att tassen (böjd RB, armen RA) når ringens vänsterkant, och var ringen ligger i armens koordinater då
  const RINGC = [KRATER[0], KRATER[1] + 30 - 94];   // ringens mitt i den öppna asken (ringasken: ry = T − 28)
  kattUte(0, GOLV, KS, ans(F.ute.L, 'glad', 'glad', 0), pos(F.ute.L, { ...bojO(RB), armar: [8, RA] })); bojKatt(F.ute, RB);
  KX_RING = RINGC[0] - 23 - tass(F.ute)[0];
  kattUte(KX_RING, GOLV, KS, ans(F.ute.L, 'glad', 'glad', 0), pos(F.ute.L, { ...bojO(RB), armar: [8, RA] })); bojKatt(F.ute, RB);
  { const el = [...F.ute.g.querySelectorAll('image.arm-r')].find(e => +e.getAttribute('opacity') > 0.5), m = $('kamera').getCTM().inverse().multiply(el.getCTM()).inverse(), q = new DOMPoint(...RINGC).matrixTransform(m); RING_L0 = [q.x, q.y]; }
  window.MATT = { SKED0, CUPO, XL, XR, KX_PUT, PUT_D, BS, BP, KX_RING, RING_L0, tassRing: tass(F.ute) };
}

window.seek = t => {
  NU = Math.min(T0 + t, T1 - 0.001);
  const id = ({ 1: ID1, 2: ID2, 3: ID3, 4: ID4 })[DEL].findLast(k => k[1] <= NU)[0];
  if (DEL < 3) stallRaket(R, RF[0], RF[1], 0, RS);
  ({ 1: del1, 2: del2, 3: del3, 4: del4 })[DEL](id);
  boil(NU); window.kant?.uppdatera();
};
const E = 'assets/ljud/effekter/';
// Effekterna hörs (granskningen 2026-12-02): varje effekt toppar runt −21 dB (viktiga, vol ≥ 0,45) eller −23 dB i effekter.wav.
// TOPP = filens topp i dB genom render.mjs kedja (aformat + afade in 3 ms, volumedetect); render.mjs ger vol × 0,4. Mät om med volumedetect om en fil byts.
const TOPP = { 'glimt/glimt-1': -25.9, 'glimt/glimt-2': -16.8, 'hopp-mjuk/hopp-mjuk-1': -8.9, 'hopp-mjuk/hopp-mjuk-2': -9.0, 'klistra/klistra-1': -16.2, 'klistra/klistra-2': -6.1,
  'klonk/klonk-1': -6.0, 'lampa-klick/lampa-klick-4': -10.2, 'pling/pling-4': -17.0, 'glitter/glitter-1': -10.0, 'glitter/glitter-4': -17.0,   // pling-4 och glitter-1: hörbar topp ur kurvan (tindra-3 har bara en spik i första ms, pling-3 0,3 s tystnad)
  'landa-mjuk/landa-mjuk-1': -9.0, 'landa-mjuk/landa-mjuk-2': -9.0, 'landa-mjuk/landa-mjuk-3': -9.1, 'mjau-gullig/mjau-gullig-1': -5.4, 'mjau-gullig/mjau-gullig-2': -3.0,
  'moln-puff/moln-puff-1': -17.2, 'moln-puff/moln-puff-2': -12.3, 'moln-puff/moln-puff-3': -12.1, 'plopp/plopp-1': -3.1, 'pop/pop-1': -1.3, 'raket-start/raket-start-1': -7.2,
  'raket-start/raket-start-2': -0.2, 'tass/tass-1': -9.1, 'tass/tass-3': -9.0, 'tindra/tindra-1': -3.1, 'tindra/tindra-2': -14.6, 'tindra/tindra-3': -3.5, 'zipp/zipp-1': -3.3 };
// smasteg-1 och mjau-glad-1…4 är tysta filer (bara ett klick de första 50 ms): tass per steg och mjau-gullig i stället (2026-12-02)
const stegLjud = (t0, t1, n) => Array.from({ length: n }, (_, k) => [`tass/tass-${k % 2 ? 3 : 1}`, t0 + (k + 1) / n * (t1 - t0) - 0.03, 0.3, 0.3]);   // ett tassteg när foten landar (q = k/n)
const niva = (n, vol) => n in TOPP ? Math.min(40, 10 ** (((vol >= 0.45 ? -21 : -23) - TOPP[n]) / 20) / 0.4) : vol;
window.LJUD = ({
  1: [...stegLjud(10.9, 12.5, 4), ['tindra/tindra-1', RAKET_ORD, 0.35, 1.6], ['mjau-gullig/mjau-gullig-1', 18.2, 0.4, 1.2],
    ...stegLjud(GA1[0], GA1[1], 3), ['klonk/klonk-1', KLONK1, 0.4, 0.6], ['pop/pop-1', POP1[1] - 0.05, 0.4, 0.6]],
  2: [['moln-puff/moln-puff-1', 41.0, 0.3, 1.2], ['tindra/tindra-2', BLANK, 0.35, 1.6], ['glimt/glimt-2', RING_ORD - 0.4, 0.3, 1.2], ['tindra/tindra-3', GLITTRAR, 0.35, 1.6],
    ['klistra/klistra-1', SKED_ORD, 0.4, 0.8], ['klistra/klistra-2', RING_ORD, 0.4, 0.8], ['moln-puff/moln-puff-2', 59.95, 0.3, 1.2]],
  3: [['raket-start/raket-start-1', 163.0, 0.25, 2.4], ['landa-mjuk/landa-mjuk-2', LAND, 0.6, 1.0], ['moln-puff/moln-puff-3', LAND + 0.05, 0.3, 1.4], ['mjau-gullig/mjau-gullig-2', 168.8, 0.45, 1.2],
    ['klonk/klonk-1', KLONK3, 0.4, 0.6], ...stegLjud(GA3[0], GA3[1], 3)],
  4: [['raket-start/raket-start-1', 41.0, 0.25, 2.0], ['landa-mjuk/landa-mjuk-2', LAND4, 0.6, 1.0], ['moln-puff/moln-puff-3', LAND4 + 0.05, 0.5, 1.4],
    ['klonk/klonk-1', KLONK4, 0.4, 0.6], ...stegLjud(HOPP4[0], HOPP4[1], 2), ['pling/pling-4', PEK4 - 0.08, 0.45, 1.6], ['plopp/plopp-1', DAR + 0.05, 0.5, 0.6], ['lampa-klick/lampa-klick-4', RING_ORD + 0.05, 0.35, 0.3], ['landa-mjuk/landa-mjuk-1', RULL[0], 0.35, 0.8], ['mjau-gullig/mjau-gullig-1', 46.3, 0.45, 1.2],
    ['hopp-mjuk/hopp-mjuk-1', HOPP_SIT[0], 0.45, 0.8], ['tindra/tindra-2', BLANK, 0.3, 1.6], ['glimt/glimt-1', GLITTER, 0.25, 1.2],
    ['glimt/glimt-2', RING_ORD - 0.4, 0.25, 1.2], ['glitter/glitter-1', GLITTRAR - 0.25, 0.45, 1.0], ['hopp-mjuk/hopp-mjuk-2', RHOPP[0], 0.4, 0.8], ['landa-mjuk/landa-mjuk-3', RHOPP[1], 0.4, 0.8], ['glitter/glitter-4', RKONT, 0.35, 1.0], ['tindra/tindra-1', 63.1, 0.35, 1.4]],
})[DEL].map(([n, s, vol, langd]) => ({ fil: `${E}${n}.m4a`, t: s - T0, vol: niva(n, vol), langd, fadeIn: 0.003 }));   // 3 ms: attacken på klonk, tindra och klistra är kvar

window.ready = (async () => {
  if (DEL === 4) { await laddaRiggar(['katt']); await klarMane(); await bilderKlara(); window.seek(0); return true; }
  await laddaRiggar();
  $('himmel').innerHTML = remsaBild();
  R = byggRaket($('raket'));
  F = { inne: ny('katt', R.inne), ute: ny('katt', R.over), ...(DEL === 1 ? {} : { hund: ny('hund', $('figurer')), uggla: ny('uggla', $('figurer')) }) };
  F.inne.g.classList.add('i-fonstret');
  byggBak(); R.bak = R.g.querySelector('.bak');   // katten går in och ut bakom raketen
  stallRaket(R, RF[0], RF[1], 0, RS);
  if (DEL === 2) {
    window.kant?.lagg($('sked'), { andel: 0.01 }); window.kant?.lagg($('ring'), { andel: 0.01 });
    // skedens plats: där tassen når när katten böjer sig helt; filten ligger under den på golvet
    K = kamera(1, 960, 540); kattUte(STA.katt, GOLV, KS, ans(F.ute.L, 'glad', 'glad', 0), bojPose(F.ute.L, 1)); bojKatt(F.ute, 1); SKED0 = tass(F.ute);
    window.MATT = { sked0: SKED0 };
    const fy = SKED0[1] + 7, x0 = SKED0[0] - 50, x1 = SKED0[0] + 170;
    $('plats').innerHTML = `<path d="M${f1(x0 + 14)} ${f1(fy)} L${f1(x1 - 10)} ${f1(fy)} L${f1(x1 + 12)} ${f1(fy + 34)} L${f1(x0 - 12)} ${f1(fy + 34)} Z" fill="#7FB3E8"/>
      ${[0.25, 0.5, 0.75].map(k => `<path d="M${f1(lerp(x0, x1, k))} ${f1(fy + 1)} L${f1(lerp(x0, x1, k) + 12 * (k - 0.5) * 2)} ${f1(fy + 33)}" stroke="#FFF6E0" stroke-width="9" opacity="0.8"/>`).join('')}
      <path d="M${f1(x0)} ${f1(fy + 17)} L${f1(x1)} ${f1(fy + 17)}" stroke="#FFF6E0" stroke-width="9" opacity="0.8"/>`;
  }
  await bilderKlara(); window.seek(0); return true;
})();
