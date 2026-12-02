// 064 Vintern i boken, grind 6: hela scenen i Kritans bok. Uppslaget som storyboarden (storyboard/scen.js, grind 5 godkänd),
// motorn som 063 (avsnitt/063-hosten-i-boken/scener/boken/boken.js): korten, kritan, kaninens v2-rigg på ett kort, kameran som vyer.
// Snön i kod: kullarna, granarna och trädet har en snöfri och en snöig bild (kod/vinter.js, prov/trad/trad.js), och snön växer in
// uppifrån (marken nerifrån) i rad 05b. Fåglarna är 043:s fagel.js. Scenens t = 0 är rad 01a (loggan, rad 00, läggs på i sammansättningen).
//   node avsnitt/062-sommaren-i-boken/scener/render.mjs avsnitt/064-vintern-i-boken/scener/boken --snabb
import * as THREE from 'three';
import { duk, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, k01, lerp, mjuk, bump, reser, v3, rader, scenen, bild, lad, ruta, dataUrl, kontur, bredareC, mat, mark, vik, stall, kortmotor,
  PARM, SLUTET, fallning, figurKort, renaOgon, vink, gaRikt, kritan, ljuset, djupskarpa, kamera, starta } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad, sittplats, W as TW, H as TH } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { granSno, kulleSno, frost } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

// ---- raderna ----
const RD = rader(await import('/avsnitt/064-vintern-i-boken/storyboard/rader.mjs')), { RAD, RR, S, LN, MAL, SVAR, DURATION, rad, GLES, MATTA, GA_STEN, GA_TILL, GA_PINNE, GA_RUNT, PLOCK } = RD;
const ORD = { snoflinga: 0.37, knarr1: 0.06, knarr2: 0.73, plopp1: 0.05, plopp2: 0.15, snoboll: 1.2, stor: 0.22, mellan: 1.11, liten: 2.4,
  en: 0.06, tva: 0.72, tre: 1.15, rod: 0.26, bla: 0.27, gul: 0.49, snogubbe: 0.75, ogon: 0.33, morot: 0.35, armar: 0.24, halsduk: 0.6, fin: 0.44,
  stenar: 0.61, pinnar: 0.72, morot2: 0.48, blinkar: 1.81, hejFlinga: 0.52, hejFaglar: 0.62, hejGubbe: 0.63, hejKanin: 0.57 };   // samma som rader.mjs (whisper)

// ---- renderaren ----
const SC = scenen(), { scen, cam } = SC;

// ---- bilderna ----
const P = '/produktion/three-rum/popupbok/bilder/', B = '/assets/bakgrunder/', RQ = '/assets/rekvisita/';
const [HIMMEL, MOLN1, MOLN2, MOLN3, SNOBOLL, GUBBE, TUSS] = await Promise.all([
  ...['himmel', 'moln-stor', 'moln-mellan', 'moln-liten'].map(n => P + n + '.png'),
  RQ + 'snoboll/cut/snoboll.png', RQ + 'snogubbe/cut/snogubbe.png', RQ + 'snotuss/cut/snotuss.png'].map(lad));
const PB_SRC = '/avsnitt/039-kaninen-aker-pulka/klader-lager/pannband.png';   // bandet på huvudet (039): kritans teckning, kortet och bandet är samma bild
const [GRAN_I, KBAK_I, KFRAM_I, FLINGA_I, PB_I] = await Promise.all([B + 'skogen-gron-saker/gran.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
  RQ + 'snoflinga/cut/snoflinga.png', PB_SRC].map(bild));
const FLINGA = tex(trim(FLINGA_I)), PANNBAND = tex(trim(PB_I));
// snögubbens delar som kaninen hittar (Sanna 28/11): pinnarna är rekvisitans kvist, moroten ritas av kritan (rekvisitans morot)
const [KVIST, MOROT_I] = await Promise.all([lad(RQ + 'kvist/cut/kvist.png'), bild(RQ + 'morot/cut/morot.png')]);
const MOROT = tex(trim(MOROT_I)), MOROT_URL = await dataUrl(RQ + 'morot/cut/morot.png');
// näsan: moroten utan blasten (bladen trycks in i snön när den sätts dit), samma beskärning som trim()
const NASA = (() => { const r = ruta(MOROT_I), x0 = 226, c = duk(r.ox + r.w - x0, r.h); c.getContext('2d').drawImage(MOROT_I, x0, r.oy, c.width, r.h, 0, 0, c.width, r.h); return tex(c); })();
const KONTUR = Object.fromEntries(await Promise.all([['flinga', 'snoflinga-kontur.json'], ['pannband', 'pannband-kontur.json'], ['morot', 'morot-kontur.json'], ['halsduk', 'halsduk-kontur.json']].map(async ([n, f]) => [n, await kontur('/avsnitt/064-vintern-i-boken/kod/' + f)])));   // kod/: konturerna med detaljstreck (2026-11-28)
// snöflingan: bara konturen, i sex drag (ett per arm), så att armarna blir skarpa (Sanna 28/11: "no need for inner drawing, just outline")
const FLINGA_DRAG = (await (await fetch('/avsnitt/064-vintern-i-boken/kod/snoflinga-kontur-armar.json')).json()).drag;
// pannbandet ligger i png:ns övre tredjedel (synligt 308–710 × 212–321 av 1024 × 1024), och uppslag.js lägger fyllningens mitt och gnistorna i bildens mitt
// (512, 512), alltså långt under bandet. Kritan får en kopia beskuren till 1018 × 532 med samma origo: mitten blir bandets mitt, konturens px är oförändrade.
const PB_RIT = Object.assign(document.createElement('canvas'), { width: 1018, height: 532 }); PB_RIT.getContext('2d').drawImage(PB_I, 0, 0);
const FLINGA_URL = await dataUrl(RQ + 'snoflinga/cut/snoflinga.png'), PB_URL = PB_RIT.toDataURL('image/png');

// ---- snön på korten: en snöfri bild (A) och en snöig (B) i samma ruta; snön växer in uppifrån (marken: nerifrån) ----
function union(A, Bc) {   // beskär båda till det som syns i någon av dem
  let y0 = A.height, y1 = 0, x0 = A.width, x1 = 0;
  for (const c of [A, Bc]) { const a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    for (let y = 0; y < c.height; y++) for (let u = 0; u < c.width; u++) if (a[(y * c.width + u) * 4 + 3] > 128) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (u < x0) x0 = u; if (u > x1) x1 = u; } }
  return [A, Bc].map(c => { const ut = duk(x1 - x0 + 3, y1 - y0 + 3); ut.getContext('2d').drawImage(c, x0 - 1, y0 - 1, ut.width, ut.height, 0, 0, ut.width, ut.height); return ut; });
}
function snoBild(A, Bc, nerifran = false, MJ = 0.35) {
  const c = duk(A.width, A.height), x = c.getContext('2d'), tmp = duk(A.width, A.height), y = tmp.getContext('2d'), T = tex(c); let kk = -1;
  const satt = k => { k = Math.round(k01(k) * 90) / 90; if (k === kk) return; kk = k; const Hh = A.height, mj = MJ;   // mjuk kant: snön lägger sig, inget svep
    x.clearRect(0, 0, c.width, c.height); x.drawImage(A, 0, 0);
    if (k >= 1) x.drawImage(Bc, 0, 0);
    else if (k > 0) { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, c.width, c.height); y.drawImage(Bc, 0, 0);
      const e = k * (1 + mj), g = y.createLinearGradient(0, 0, 0, Hh);
      const s0 = k01(e - mj), s1 = k01(e); if (nerifran) { g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(Math.min(0.999, 1 - s1 + 1e-4), 'rgba(0,0,0,0)'); g.addColorStop(Math.min(1, 1 - s0), '#000'); g.addColorStop(1, '#000'); }
      else { g.addColorStop(0, '#000'); g.addColorStop(s0, '#000'); g.addColorStop(Math.min(1, Math.max(s0 + 1e-4, s1)), 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0)'); }
      y.globalCompositeOperation = 'destination-in'; y.fillStyle = g; y.fillRect(0, 0, c.width, c.height); x.drawImage(tmp, 0, 0); }
    T.needsUpdate = true; };
  satt(0); return { T, satt };
}
const GRAN_S = snoBild(...union(granSno(GRAN_I, 0), granSno(GRAN_I, 1, 0.48)))   // mindre snö (Sanna 30/11);
// kullarna: snäv kant (0,12), annars växte snön in som dimma (QA 29/11)
const KBAK_S = snoBild(bredareC(kulleSno(KBAK_I, 0), 5.2), bredareC(kulleSno(KBAK_I, 1), 5.2), false, 0.12);
const KFRAM_S = snoBild(bredareC(kulleSno(KFRAM_I, 0), 6.2), bredareC(kulleSno(KFRAM_I, 1), 6.2), false, 0.12);
const TRAD_S = snoBild(kaltTrad({ sno: 0 }), kaltTrad({ sno: 1 }));   // otrimmat, så att sittplats() stämmer
const MARK_S = snoBild(mark('#9DB39A', '#B2C4AE', '#879E86'), mark('#F7F9FC', '#FFFFFF', '#DCE6F2'), true);

skrivbord(scen);
const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: FLINGA.image, doodles: true, oppna: PARM });

// ---- uppslaget (som storyboarden) ----
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['40,50,70', 0.36, 0.14] });
// kortet byter inte bild när snön växer: snoBild ritar om samma canvas (texturen), djupmaterialet följer med
const BAK = [kort(KBAK_S.T, 2.15 / 5.2, 0, -0.6), kort(KFRAM_S.T, 1.95 / 6.2, 0.05, -0.47)];
BAK.forEach(k => k.m.receiveShadow = false);   // annars blev granarnas och trädets skuggor grå spökträd på de snöiga kullarna
const VHIMMEL = (() => { const c = frost(HIMMEL.image), x = c.getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.35; x.fillStyle = '#F2F6FA'; x.fillRect(0, 0, c.width, c.height); return tex(bredareC(c, 1.5)); })();
pa(VHIMMEL, 1.53, 0, 0.01 + 1.53 / 2, 0.004, 2.3);   // vinterhimmel: blekare, kallare
// Sanna 28/11 "no cloud overlap for any videos, no cloud over sun": molnen drev förr 0,01–0,012/s åt var sitt håll och gled in i varandra.
// Nu fasta platser fria från varandra (och solen), eget djup per moln och bara en lugn gungning ±0,05, som 062.
const MOLNEN = [[MOLN1, 0.22, -0.66, 0.9], [MOLN2, 0.16, -0.3, 1.14], [MOLN3, 0.13, 0.66, 1.0]].map(([m, h, x, y], i) => ({ m: pa(m, h, x, y, 0.016 + 0.006 * i), x, i }));
const FL = { x: 0.12, upp: 1.12, h: 0.26 };   // snöflingan på himlen (kritans första teckning)
const FLINGAN = pa(FLINGA, FL.h, FL.x, FL.upp, 0.012);
const GRANAR = [[-0.7, -0.2, 0.62], [-0.93, -0.3, 0.5]].map(([x, z, h]) => kort(GRAN_S.T, h, x, z));
const TR = { x: 0.4, z: -0.16, h: 0.8 }, TRADET = kort(TRAD_S.T, TR.h, TR.x, TR.z, { vaj: 1 }), TS = TR.h / TH;
const MARKEN = platt(MARK_S.T, 2.26, 0, 0.0, 1.5, SIDA + 0.0004);
// förgrund och mitt (Sanna 28/11 "a few more assets, maybe fg … the snow bit not the others"): två snödrivor fram, en driva och en snötuss bakom kaninen (förgrunden ensam syntes knappt i närbilderna),
// utanför kaninens vägar, bollarna och pannbandets teckning. Växer in med snön, fälls ner med de andra korten när boken stängs. [bild, x, z, höjd, spegel]
const DRIVA = await lad(B + 'julskogen-saker/snodriva.png');
// STENDRIVA (QA 29/11): stenarna ligger uppe på den, där kaninens vänstra tass når när den står på PLATS.stenar (0,52, 0,36) och hukar
// (tassen ca 0,152 till vänster och 0,085 över sidan); den låga högra kullen under stenarna, kaninen till höger om drivan
const STENDRIVA = [DRIVA, 0.35, 0.37, 0.09, false];
const FRAM = [[DRIVA, -0.98, 0.4, 0.13, false], [DRIVA, 0.6, 0.5, 0.12, true], [DRIVA, -0.12, -0.1, 0.11, true], [TUSS, 0.2, -0.03, 0.065, false], STENDRIVA]
  .map(([b, x, z, h, sp]) => { const k = kort(b, h, x, z, { flik: false }); if (sp) k.m.scale.x = -1; k.sp = sp ? -1 : 1; return k; });

// ---- fåglarna (043:s fagel.js) på trädets grenar: barn till trädkortet, så att de fälls upp och ner med det ----
const FB = { x: -150, y: -330, w: 1100, h: 1050 }, FE = 0.07 / 689, FAGEL_F = ['rod', 'bla', 'gul'];
const FAGEL_URL = await Promise.all(FAGEL_F.map(f => dataUrl(`${RQ}smafaglar/cut/fagel-kropp-${f}-kod.png`)));
const FAGLAR = FAGEL_F.map((f, i) => {
  const c = duk(440, 420), T = tex(c), g = new THREE.PlaneGeometry(FB.w * FE, FB.h * FE);
  g.translate((FB.x + FB.w / 2 - 400) * FE, (689 - (FB.y + FB.h / 2)) * FE, 0);   // origo i fötterna
  const m = new THREE.Mesh(g, mat(T, { alphaTest: 0.5, side: THREE.DoubleSide })); m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T, alphaTest: 0.5 });
  TRADET.m.add(m); return { f, i, c, T, m, nyckel: '', img: new Image() };
});
async function ritaFagel(F, o) {   // ritar om bara när läget ändras
  const q = { flax: +o.flax.toFixed(2), oppen: +o.oppen.toFixed(2), blink: +o.blink.toFixed(1), t: o.flax > 0.01 ? +o.t.toFixed(3) : 0 }, n = JSON.stringify(q);
  if (n === F.nyckel) return; F.nyckel = n;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${FB.x} ${FB.y} ${FB.w} ${FB.h}" width="440" height="420">${window.fagelSvg(F.f, { ...q, href: FAGEL_URL[F.i] })}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); F.img.src = url; await F.img.decode(); URL.revokeObjectURL(url);
  const x = F.c.getContext('2d'); x.clearRect(0, 0, 440, 420); x.drawImage(F.img, 0, 0, 440, 420); F.T.needsUpdate = true;
}
const tradLokal = p => v3((p.x - TW / 2) * TS, (TH - p.y) * TS, 0.004);   // trädets px → trädkortets egna koordinater

// ---- kaninen: v2-riggen på ett kort ----
const NS = 'http://www.w3.org/2000/svg';
const L = await v2rigg('kaninen-kanel'), FOT = L.FOTTER || 947, TOPP = 31, G = L.figur(512, FOT, 1, $('figurer'));
// öronen i egna grupper (som 039), så att frosten och snöflingorna på spetsarna följer örat
const SPETS = { l: [316, 36], r: [706, 36] };
G.querySelectorAll('image.ear-l, image.ear-r').forEach(img => {
  const klass = img.getAttribute('class'), s = klass.at(-1), yttre = document.createElementNS(NS, 'g'), grupp = document.createElementNS(NS, 'g');
  // yttre: riggens vridning; grupp (inre): örat dras ner under bandet (gom), med frosten och flingorna
  yttre.setAttribute('class', klass); grupp.setAttribute('class', 'ora-in ora-in-' + s); img.setAttribute('class', 'ora-bild'); img.replaceWith(yttre); yttre.appendChild(grupp); grupp.appendChild(img);
  const [x, y] = SPETS[s];
  $('defs').insertAdjacentHTML('beforeend', `<mask id="oramask-${s}" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><image href="${img.getAttribute('href')}" width="1024" height="1024" filter="url(#oraform)"/></mask>`);
  grupp.insertAdjacentHTML('beforeend', `<radialGradient id="frostg-${s}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="150"><stop offset="0" stop-color="#C4DAF4"/><stop offset="0.55" stop-color="#C4DAF4" stop-opacity="0.6"/><stop offset="1" stop-color="#C4DAF4" stop-opacity="0"/></radialGradient>
    <rect class="frost" x="${x - 160}" y="${y - 20}" width="320" height="200" fill="url(#frostg-${s})" opacity="0" mask="url(#oramask-${s})"/>
    <g class="oronsno">${[[-14, 6, 15], [12, 2, 13], [0, -10, 12]].map(([dx, dy, r], i) => `<g class="flk" data-i="${i}" data-x="${x + dx}" data-y="${y + dy}">
      <circle r="${r + 6}" fill="#fff"/><circle cy="3" r="${r}" fill="#C9DAEE"/><circle cy="-1" r="${r - 2}" fill="#F7F9FC"/></g>`).join('')}</g>`);
});
// pannbandet på huvudet (039:s kodband, klader-lager/pannband.png: bandet x 304–714, y 209–324), i kroppen efter magen så att det följer huvudet
G.querySelector('.mage').insertAdjacentHTML('afterend', `<g id="band" display="none"><image href="/avsnitt/039-kaninen-aker-pulka/klader-lager/pannband.png" width="1024" height="1024"/></g>`);
// lika hög som kanel.png-kortet i storyboarden (0,34)
const KANKORT = await figurKort(scen, cam, L, G, { fot: FOT, topp: TOPP, hojd: 0.34 }), { m: kanin, fig2varld, BL, nick } = KANKORT;
L.rita(G, L.NEUTRAL, L.POSE0);

// ---- pannbandets kort, snöbollarna, snögubben, snötussen ----
const PBPOS = [-0.22, 0.37], PBW = 402 * 0.34 / (FOT - TOPP), PB_STOR = 2.1;   // 28/11: större (teckningen var en smal remsa) och längre åt vänster, fritt från kaninens fötter   // lika bred som bandet på huvudet (bildens x 308–710): inget byte när kortet når fram
// Sanna 28/11 "dont draw laying down": vid fötterna såg det breda bandet ut som en matta på snön. Nu ritas det i luften bredvid kaninen
// (kritan-ritar: stående plan mot kameran), utan flik och markskugga, och glider därifrån till huvudet.
const PB_LUFT = 0.24, PBKORT = kort(PANNBAND, PBW * PANNBAND.image.height / PANNBAND.image.width, ...PBPOS, { y: SIDA + PB_LUFT, flik: false });
// den stora rullas längst bort (mot granarna), de mindre stannar före den: ingen boll rullar genom en annan
// QA 29/11: hela snögubben (och kaninens platser runt den, vyerna mot den) 0,14 åt höger, bort från sidans vänsterkant: vyerna
// mot snögubben tittade ut över kanten (skrivbordet och pärmkanten i bild)
const BOLLPOS = [[-0.36, 0.2, 0.15], [-0.19, 0.2, 0.115], [-0.04, 0.2, 0.085]];   // 28/11: snögubben närmare kaninen
// "hornen" på snögubben (Sanna 30/11): lad() beskär bollen till kanten, och när texturen vrids drogs kantens pixlar ut till streck i hörnen. Luft runt om.
const BOLL_LUFT = (() => { const i = SNOBOLL.image, c = duk(i.width + 12, i.height + 12); c.getContext('2d').drawImage(i, 6, 6); return tex(c); })();
const BOLLTEX = BOLLPOS.map(() => { const T = BOLL_LUFT.clone(); T.center.set(0.5, 0.5); T.needsUpdate = true; return T; });   // egen textur per boll, så att den kan rulla
const BOLLAR = BOLLPOS.map(([x, z, h], i) => kort(BOLLTEX[i], h, x, z, { flik: false }));
BOLLAR.forEach((k, i) => { k.m.material.color.set('#EDF2FA'); k.m.material.emissiveMap = BOLLTEX[i]; });   // lite blåare än snön, så att bollarna syns mot den
// 28/11 "polish snöbollar": ett lager ovanpå som inte rullar med kornen: ljus uppe till vänster, mjuk blå skugga nere till höger
// (formen, som en riktig boll) och en vit klistermärkeskant som de andra urklippen. lad() beskär snoboll.png till bollen, så
// lagret är 6 % större än bollens kort och kanten ligger utanför bollens egen kant.
const BSTOR = 1.06;
const BOLLYTA = (() => { const N = 512, c = duk(N, N), x = c.getContext('2d'), cx = N / 2, r = N / 2 / BSTOR;
  x.save(); x.beginPath(); x.arc(cx, cx, r * 0.985, 0, 2 * Math.PI); x.clip();
  const g = x.createRadialGradient(cx - 0.38 * r, cx - 0.42 * r, 0, cx - 0.38 * r, cx - 0.42 * r, 1.75 * r);
  g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.2, 'rgba(255,255,255,0.45)'); g.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.addColorStop(0.7, 'rgba(120,150,205,0.22)'); g.addColorStop(0.9, 'rgba(95,128,190,0.5)'); g.addColorStop(1, 'rgba(85,118,182,0.6)'); x.fillStyle = g; x.fillRect(0, 0, N, N); x.restore();
  let fro = 7; const sl = () => (fro = (fro * 9301 + 49297) % 233280) / 233280;   // handklippt kant: radien varierar lite runt varvet
  const w = 0.024 * 2 * r; x.beginPath(); for (let i = 0; i <= 72; i++) { const v = i / 72 * 2 * Math.PI, q = r + w / 2 - 1 + w * (sl() - 0.5) * 0.3;
    x[i ? 'lineTo' : 'moveTo'](cx + q * Math.cos(v), cx + q * Math.sin(v)); } x.lineWidth = w; x.strokeStyle = 'rgba(255,255,255,0.97)'; x.stroke();   // vit kant, ca 2,5 % av diametern
  return tex(c); })();
BOLLAR.forEach(k => { const mt = k.m.material.clone(); Object.assign(mt, { map: BOLLYTA, emissiveMap: null, transparent: true, alphaTest: 0.01, depthWrite: false });
  mt.color.set('#FFFFFF'); if (mt.emissive) mt.emissive.set(0x000000);
  const G2 = new THREE.PlaneGeometry(k.w * BSTOR, k.h * BSTOR); G2.translate(0, k.h / 2, 0);
const o = new THREE.Mesh(G2, mt); o.position.z = 0.0008; o.renderOrder = 2; k.m.add(o); });
// snögubben (Sanna 28/11: "adding nose eyes arms"): tornet av de tre bollarna är snögubben, och ögonen, moroten, pinnarmarna och halsduken
// poppar upp på sina ord (rad 22c–22f). Delarna är urklippta ur snogubbe.png (kod/gubbe-delar/), armarna ritas här. Bollarna och delarna
// ligger i gruppen GUBB med foten i den stora bollens fotpunkt, så att tornet fälls ner som ett kort när boken stängs.
// SNOGUBBEN är ett osynligt kort som bara ger fällningens tider och vinkel (FALL.ner).
const SNOGUBBEN = kort(GUBBE, 0.30, -0.26, 0.207); SNOGUBBEN.m.visible = false; if (SNOGUBBEN.flik) SNOGUBBEN.flik.visible = false;
const [BX, BZ] = [BOLLPOS[0][0], BOLLPOS[0][1]], GUBB = new THREE.Group(); GUBB.position.set(BX, SIDA, BZ); scen.add(GUBB);
BOLLAR.forEach(k => GUBB.attach(k.m)); const GS = 1.25; GUBB.scale.setScalar(GS);   // 28/11 "make snowman larger": hela tornet (och bollarna) 1,25 gånger större; lokala lägen delas med G
const GD = '/avsnitt/064-vintern-i-boken/kod/gubbe-delar/', [HALSDUK] = await Promise.all(['halsduk'].map(n => lad(GD + n + '.png')));
// stenarna (ögonen): små mörkgrå kritstenar i kod, lite olika form, ljus uppe till vänster och en vit klistermärkeskant
const STEN = [3, 8].map(fro => { const N = 128, c = duk(N, Math.round(N * 0.84)), x = c.getContext('2d'), cx = N / 2, cy = c.height / 2, rx = N * 0.4, ry = c.height * 0.38;
  const sl = () => (fro = (fro * 9301 + 49297) % 233280) / 233280, R = Array.from({ length: 12 }, () => 0.9 + 0.14 * sl());
  const form = (u, v, d = 0) => { x.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI, j = i / 4, k = R[Math.floor(j) % 12] + (R[Math.ceil(j) % 12] - R[Math.floor(j) % 12]) * (j % 1);
    x[i ? 'lineTo' : 'moveTo'](u + (rx * k + d) * Math.cos(a), v + (ry * k + d) * Math.sin(a)); } x.closePath(); };
  form(cx, cy, 7); x.fillStyle = '#FFFFFF'; x.fill();   // kanten
  form(cx, cy); const g = x.createRadialGradient(cx - rx * 0.35, cy - ry * 0.4, 2, cx, cy, rx * 1.1); g.addColorStop(0, '#79808A'); g.addColorStop(0.5, '#4E545D'); g.addColorStop(1, '#353A42'); x.fillStyle = g; x.fill();
  x.save(); x.clip(); for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${sl() < 0.5 ? '255,255,255' : '20,22,26'},${0.08 + 0.1 * sl()})`; x.fillRect(cx - rx + 2 * rx * sl(), cy - ry + 2 * ry * sl(), 2, 2); } x.restore();   // kritkorn
  x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.arc(cx - rx * 0.2, cy - ry * 0.1, rx * 0.55, Math.PI * 1.15, Math.PI * 1.45); x.stroke();   // glansen
  return tex(c); });
// en del: ett platt kort i gruppen, w bred i världen, origo i (ox, oy) av bilden (0–1); pop: tid då den poppar ut
const GDEL = [];
function del(map, w, [x, y, z], pop, o = {}) { const h = w * map.image.height / map.image.width, g = new THREE.PlaneGeometry(w, h);
  g.translate((0.5 - (o.ox ?? 0.5)) * w, ((o.oy ?? 0.5) - 0.5) * h, 0);
  const m = new THREE.Mesh(g, mat(map, { alphaTest: 0.5, side: THREE.DoubleSide })); m.position.set(x, y, z); if (o.rz) m.rotation.z = o.rz; if (o.sx) m.scale.x = o.sx;
  GUBB.add(m); GDEL.push({ m, pop, sx: o.sx ?? 1, vira: o.vira, satt: o.satt, arm: o.arm, rz: o.rz ?? 0 }); return m; }
const HUVUD = 0.15 * 0.8 + 0.115 * 0.8 + 0.085 / 2, MITT = 0.15 * 0.8 + 0.115 / 2, KH = 0.085 / 456, KM = 0.115 / 582;   // bollarnas mitt; snogubbe.png:s px → världen
const TUSSEN = kort(TUSS, 0.043, 0, 0, { flik: false });
Object.assign(TUSSEN.m.material, { emissiveMap: TUSS, emissive: new THREE.Color(0.32, 0.32, 0.34) });   // vitare snö, inte en grå mössa
// spåren: fotspåren (rad 06 och 06c, byggs efter gångarna) och bollarnas rullspår (rad 15–15c), ljusblå i snön
// fotspåret (Sanna 30/11 "improve footsteps"): en tydlig kaninfot i snön: lång trampdyna och tre tår, mjuk snövall runt om och skugga i överkanten
const SPAR_TEX = (() => { const c = duk(192, 256), x = c.getContext('2d'), F = [[96, 150, 44, 78], [56, 48, 20, 24], [96, 34, 21, 26], [136, 48, 20, 24]];
  const form = (d, fill, blur, dx = 0, dy = 0) => { x.filter = blur ? `blur(${blur}px)` : 'none'; x.fillStyle = fill; for (const [cx, cy, rx, ry] of F) { x.beginPath(); x.ellipse(cx + dx, cy + dy, rx + d, ry + d, 0, 0, Math.PI * 2); x.fill(); } };
  form(9, 'rgba(255,255,255,0.95)', 4); form(0, '#8FAAD4', 1.5); form(-7, '#B3C8E6', 5, 8, 0);   // vallen, skuggan i kanten, ljusare botten
  x.filter = 'none'; return tex(c); })();
const sparMat = () => new THREE.MeshBasicMaterial({ map: SPAR_TEX, transparent: true, depthWrite: false, opacity: 0 });
const PLATS = { in: [0.8, 0.2], mitt: [-0.08, 0.2], steg: [0.06, 0.24], bollar: [0.18, 0.26], gran: [-0.58, -0.03], trad: [0.16, 0.1], 'vid-bollar': [0.17, 0.3], 'mot-trad': [-0.2, 0.1], 'vid-gubbe': [-0.04, 0.3],
  stenar: [0.52, 0.36], 'gubbe-h': [-0.16, 0.31], 'gubbe-v': [-0.56, 0.31] };   // 28/11: stenarna ligger till vänster om stenar-platsen, pinnarna på båda sidor om gubbe-v (vid granarna)
// QA 29/11: snögubben står på x −0,36 (BOLLPOS). gubbe-h och gubbe-v ligger på var sin sida om den, inte framför den, så att barnet ser
// när delarna sätts dit och ingen pinne flyger genom kaninen. gran: lite åt vänster och bakåt, så att den stora bollen inte står framför kaninen.
// spåret: mjuka kanter och tonade ändar (förut en skarp rektangel)
const SPARTEX = (() => { const c = duk(256, 64), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 64), h = x.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.35, 'rgba(255,255,255,1)'); g.addColorStop(0.65, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 64); x.globalCompositeOperation = 'destination-in';
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.15, 'rgba(0,0,0,1)'); h.addColorStop(0.9, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = h; x.fillRect(0, 0, 256, 64); return tex(c); })();
const RULLSPAR = BOLLPOS.map(([x, z, h]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#B4CBE6', map: SPARTEX, transparent: true, opacity: 0, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = SIDA + 0.0014; scen.add(m); return m; });

// snöfallet: platta kritflingor (små vita sprites med mjuk kant) som faller lugnt och vajar; de som når marken börjar om uppe
const FLINGA_TEX = (() => { const c = duk(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.6, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(c); })();
let fro = 11; const sl = () => (fro = (fro * 9301 + 49297) % 233280) / 233280;
const SNOFALL = Array.from({ length: 150 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLINGA_TEX, depthWrite: false, transparent: true }));
  m.userData = { x: -1.1 + 2.2 * sl(), z: -0.45 + 0.95 * sl(), fas: sl(), fart: 0.07 + 0.05 * sl(), s: 0.008 + 0.01 * sl(), v: sl() * 6 }; m.visible = false; scen.add(m); return m; });
// vinden (063): öppna krumelurer i vit krita, blåser förbi granen i rad 17
const VIND = (() => { const c = duk(2048, 700), x = c.getContext('2d'); x.strokeStyle = '#FFFFFF'; x.lineCap = 'round'; x.lineWidth = 16;
  for (const [cx, cy, s] of [[300, 220, 1], [900, 420, 0.8], [1450, 180, 1.1], [1800, 480, 0.7]]) {
    x.beginPath(); x.moveTo(cx - 220 * s, cy + 30 * s); x.bezierCurveTo(cx - 80 * s, cy - 40 * s, cx + 60 * s, cy + 40 * s, cx + 120 * s, cy);
    x.arc(cx + 120 * s, cy - 40 * s, 40 * s, Math.PI / 2, -Math.PI, true); x.stroke(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.27), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scen.add(m); return m; })();
const PULVER = Array.from({ length: 8 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLINGA_TEX, depthWrite: false, transparent: true })); m.visible = false; scen.add(m); return m; });   // snöpulver som följer tussen ner
// skenet bakom en sak som nämns (Sanna 30/11 "popping and shining" i stället för gnistor framför den): varm rund glöd med mjuka strålar, alltid bakom saken
const SKEN_TEX = (() => { const c = duk(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 20, 128, 128, 126);
  g.addColorStop(0, 'rgba(255,222,120,1)'); g.addColorStop(0.45, 'rgba(255,228,140,0.75)'); g.addColorStop(1, 'rgba(255,236,170,0)'); x.fillStyle = g;
  x.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI, r = i % 2 ? 84 : 126; x[i ? 'lineTo' : 'moveTo'](128 + r * Math.cos(a), 128 + r * Math.sin(a)); } x.closePath(); x.filter = 'blur(3px)'; x.fill(); return tex(c); })();
// Snöflingan får ett svagt, runt ljus utan strålar (Sanna 30/11, 0:17).
const FLINGLJUS = (() => { const c = duk(256, 256), x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 15, 128, 128, 126);
  g.addColorStop(0, 'rgba(255,250,225,0.65)'); g.addColorStop(0.45, 'rgba(255,250,225,0.3)'); g.addColorStop(1, 'rgba(255,250,225,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); return tex(c); })();
const SKEN = [], sken = (t0, p, r, d = 1.3, lugn = false) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: lugn ? FLINGLJUS : SKEN_TEX, depthWrite: false, transparent: true })); m.visible = false; scen.add(m); SKEN.push({ t0, p, r, d, m, lugn }); };
// små vita moln: andedräkten vid nosen (rad 07, 07b) och snöpuffar vid fötterna (skutten rad 06b, bollarna)
const puff = () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scen.add(m); return m; };
const ANDE = [0, 1, 2].map(() => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLINGA_TEX, depthWrite: false, transparent: true, opacity: 0 })); m.visible = false; scen.add(m); return m; });
const FOTPUFF = Array.from({ length: 7 }, puff);

// ---- ljuset (blekt vinterljus) och skärpedjupet ----
ljuset(scen, { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });
const DOF = djupskarpa(SC);

// ---- tiderna ----
const OPPNA = S('01b'), STANG = S('26');
const SNO = [S('05b') - 0.4, S('05b') + RR['05b'].d - 1.0];   // snön växer in (ca 4,3 s), klar 1 s före klippet: ett reaktionsslag på den vita världen
const KANIN_UPP = S('06') - 0.4;   // 28/11: kaninen går in i bild från höger ("have bunny walk in view"); kortet står redan, utanför bild
const FL_KLAR = S('04') + 0.6;                                // snöflingan på himlen är ifylld
const PB_KLAR = S('09') + 0.6, PB_UPP = S('09') + 0.85;       // pannbandet ifyllt, kortet reser sig (pop 0,85)
const PB_GLID = [S('11') + 0.65, S('11') + 1.65], PB_PA = PB_GLID[1] + 0.45;   // glider till huvudet, bandet glider ner över öronen
const PB_SATS = [S('11') + 0.3, PB_GLID[0] + 0.05];   // QA 29/11 (anticipation): bandet gungar ner lite och kaninen tittar upp och sträcker på sig, sedan lyfter det
const PLOPP = [MAL('12', 20) + ORD.plopp1, MAL('12b', 21) + ORD.plopp2];
const ORONSNO = [S('07') - 0.7, PB_GLID[1] + 0.1], ORON_MELLAN = 0.3;   // flingorna på öronspetsarna: landar (S + 0,2, 0,5, 0,8: alla före Malins "Snön landar på öronen" på 1,0, QA 29/11), faller av när bandet kommer
const FROST = [S('07') + 1.0, S('13') + 0.4];                 // spetsarna frostblå
const DARR = [S('07') + 1.3, S('08') + 0.2];                  // huttrar
const ANDAS = [S('07') + 0.8, S('08')];                       // andedräkten
const SNO_BOJ = S('14') + 0.1, PROVSNO = SNO_BOJ + 0.46 * PLOCK;   // kaninen börjar forma snön före frågan (Sanna 30/11, 1:46)
const ROLL = ['15', '15b', '15c'].map((id, i) => ({ i, a: S(id) + (i ? 0.15 : 0.05), b: MAL(id, 26) + ORD.snoboll }));   // bollen stannar på "snöboll"; den första rullar 0,55 s före "Rulla" (QA 29/11)
const GUBBE_UPP = MAL('22', 37) + ORD.snogubbe;
// tornet (Sanna 28/11: "better assemble animation of the 3 snöbollar"): den mellersta hoppar i en båge upp på den stora, sedan den lilla
// upp på den mellersta (landar 0,8 och 1,6 s in i rad 22, sno-duns), och på "snögubbe" tonas snögubben in över tornet
// QA 29/11 (anticipation): varje boll tar sats 0,3 s (trycks ihop och vickar) och kaninen hukar och lyfter armarna mot den före hoppet
// Sanna 30/11 "have bunny assemble them": kaninen går till bollen (gar), hukar och lyfter (lyft), bär den till snögubben (bar) och sätter den på plats (a, d)
const STAPEL = [null, [[0.1, 1.2], [1.6, 2.05], [2.1, 3.0], 3.05, 0.6, 0.15 * 0.8, 0.05], [[3.9, 4.9], [5.25, 5.65], [5.7, 6.8], 7.0, 0.65, 0.15 * 0.8 + 0.115 * 0.8, 0.09]].map((o, i) => o && { gar: o[0].map(x => S('22') + x), lyft: o[1].map(x => S('22') + x), bar: o[2].map(x => S('22') + x),
  a: S('22') + o[3], d: o[4], y: o[5], hojd: o[6], av: BOLLPOS[i][2] * GS / 2 + 0.1, plats: [BOLLPOS[i][0] + BOLLPOS[i][2] * GS / 2 + 0.1, 0.3] });
const KLAPP0 = MAL('22l', 49) + LN(49) + 0.15 - 1.0;   // klappen börjar; första klappen 1,0 s in
// ---- snögubbens delar (Sanna 28/11 "the bunny FINDS the parts itself"): kaninen plockar upp stenarna och pinnarna och sätter dit dem,
// kritan ritar moroten, kaninen sätter den som näsa. Gångarna [start, längd], upplockningarna (riggens plockaUpp, PLOCK s), flygningarna
// från tassen till sin plats [start, landar] (ljuden i rader.mjs ligger på landningarna) ----
const G22 = { seSten: S('22c') + 1.2, gaSten: [MAL('22c', 50) + LN(50) + 0.3, GA_STEN], gaTill: [S('22d'), GA_TILL],
  gaPinne: [MAL('22e', 51) + LN(51) + 0.3, GA_PINNE], gaRunt: [S('22f') + 1.2, GA_RUNT] };
G22.plockSten = G22.gaSten[0] + GA_STEN + 0.1; G22.plockPinne = G22.gaPinne[0] + GA_PINNE + 0.1;
const KONTAKT = 0.46 * PLOCK;   // riggens plockaUpp: handen når saken 0,46 d in, saken går över till handen på 0,15 s
const SLUT_TILL = G22.gaTill[0] + GA_TILL, SLUT_RUNT = G22.gaRunt[0] + GA_RUNT;
const FLYG = { oga: [[SLUT_TILL + 0.5, SLUT_TILL + 0.95], [SLUT_TILL + 1.2, SLUT_TILL + 1.65]],
  arm: [[S('22f') + 0.45, S('22f') + 0.95], [SLUT_RUNT + 0.35, SLUT_RUNT + 0.85]],
  tass: [S('22j') + 0.5, S('22j') + 1.1], nasa: [S('22j') + 1.6, S('22j') + 2.1] };
// sträcker sig mot snögubben med tassen som håller saken: [start, slut, hand (0 vänster, 1 höger), åt (−1 vänster, 1 höger)]
const SATT = [[SLUT_TILL + 0.1, FLYG.oga[1][1] + 0.25, 0, -1], [S('22f') + 0.05, FLYG.arm[0][1] + 0.2, 1, 1], [SLUT_RUNT + 0.05, FLYG.arm[1][1] + 0.2, 0, -1],
  [FLYG.tass[0] - 0.3, FLYG.nasa[1] + 0.25, 0, -1],
  [MAL('22j', 46) + LN(46), MAL('22j', 46) + LN(46) + 2.2, 0, -1], [S('22k') + 1.5, S('22k') + 3.1, 0, -1]];   // munnens stenar, halsduken
const POP = { morot: FLYG.nasa[1], halsduk: S('22k') + 2.8, fin: MAL('22l', 49) + ORD.fin };
// snögubben lever (rad 22m): blinkar, blinkar åt kaninen, vinkar med pinnarmen och gungar lugnt (aldrig snurr eller hopp); vinkar också på "Hej då, snögubben"
// hej då (Sanna 2/12, nya v4-repliker): sakernas rörelser räknades från de gamla filerna, där ordet kom 0,31 s in; HEJ är samma bas för de nya
const HEJ = { flinga: MAL('24b', 59) + ORD.hejFlinga - 0.31, faglar: MAL('24c', 60) + ORD.hejFaglar - 0.31, gubbe: MAL('24d', 61) + ORD.hejGubbe - 0.31 };
const LEV = { blink: S('22m') + 0.45, wink: [S('22m') + 1.15, S('22m') + 1.85], vink: [MAL('22m', 54) + ORD.blinkar + 0.4, MAL('22m', 54) + LN(54) + 2.0],
  hejda: [HEJ.gubbe + 0.15, HEJ.gubbe + 1.75] };
const ANS = 1.4;   // ansiktet större än på snogubbe.png: huvudet är litet i bild, moroten ska synas tydligt
const STEN_W = 0.030 / GS;   // stenarna (ögonen) i gruppen GUBB: 0,030 i världen (Sanna 30/11 "face a bit more cute": större ögon närmare varandra, kinder, mindre näsa, leende)
const OGON = [[-82 * KH, HUVUD + 54 * KH], [82 * KH, HUVUD + 54 * KH]], ARMAR = [[-0.045, MITT + 0.012, -0.3, -1], [0.045, MITT + 0.012, 0.3, 1]];   // [x, y] / [x, y, rz, spegel]
const NASA_W = 0.034, NASA_Y = HUVUD - 22 * KH;
const MUN = [[-92, -96], [-50, -124], [0, -134], [50, -124], [92, -96]].map(([x, y], i) => ({ x: x * KH, y: HUVUD + y * KH, f: [0.4 + 0.35 * i, 0.68 + 0.35 * i].map(o => MAL('22j', 46) + LN(46) + o) })), MUN_W = 0.0135 / GS;
// på plats blir stenarna runda ögon med en vit glimt (Sanna 30/11, "face a bit more cute")
const OGA = STEN.map(T => { const c = duk(128, 128), x = c.getContext('2d'); x.drawImage(T.image, 0, 0, 128, 128); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(48, 46, 13, 0, 7); x.arc(78, 80, 6, 0, 7); x.fill(); return tex(c); });
OGON.forEach(([x, y], i) => del(OGA[i], STEN_W, [x, y, 0.012], FLYG.oga[i][1], { satt: true }));
// Inga rosa kinder på snögubben (Sanna 30/11, 4:19).
MUN.forEach((M, i) => del(STEN[i % 2], MUN_W, [M.x, M.y, 0.0122], M.f[1], { satt: true }));
del(NASA, NASA_W, [0.004, NASA_Y, 0.0135], POP.morot, { ox: 0.03, satt: true });   // roten (där blasten satt) in i snön, spetsen pekar mot kaninen
ARMAR.forEach(([x, y, rz, sx], i) => del(KVIST, 0.085, [x, y, 0.0012], FLYG.arm[i][1], { ox: 0.03, oy: 0.55, rz, sx, satt: true, arm: i }));
const HALS = [3 * KM, HUVUD - 0.085 / 2 + 0.003 - 0.5 * 305 * KM, 0.014]; del(HALSDUK, 580 * KM, HALS, POP.halsduk, { satt: true });
const TU = { a: S('17') + 0.3, glid: S('17') + 1.2, land: S('17') + 2.1, skak: MAL('17', 29) + LN(29) + 0.5, ner: MAL('17', 29) + LN(29) + 1.3 };
const VINK = (id, n, d = 1.8) => [MAL(id, n) + 0.3, d];

// ---- kaninens platser och rörelser ----
// 28/11 (gemensam entré för bokavsnitten): gången in tar 2,4 s, kaninen stannar, sätter sig lite, tittar sig omkring och sedan på oss
const GA = [   // går lugnt: [start, slut, från, till, skutt]
  [S('06') - 0.3, S('06') + 2.8, PLATS.in, PLATS.mitt, false],   // Sanna 30/11 ("more smooth enter"): börjar utanför den breda vyn (x 0,8) och går i samma fart in, medan kameran glider in mot den
  [S('06c') + 0.15, S('06c') + 2.6, PLATS.mitt, PLATS.steg, false],
  [S('14') + 0.1, S('14') + 0.85, PLATS.steg, PLATS.bollar, false],   // börjar arbeta med snön före Malins fråga (30/11)
  // Sanna 30/11 "bunny more active": kaninen knuffar bollen hela vägen (i samma takt som den rullar) och går tillbaka efter nästa
  ...ROLL.flatMap(Q => { const e = [BOLLPOS[Q.i][0] + BOLLPOS[Q.i][2] * GS / 2 + 0.1, PLATS.bollar[1]]; return [[Q.a, Q.b, PLATS.bollar, e, false], [Q.b + 1.25, Q.b + 2.65, e, PLATS.bollar, false]]; }),
  // Går synligt runt snöbollarna på deras framsida till granen, i stället för att byta plats på klippet (Sanna 30/11, 2:19).
  [S('17') - 4.8, S('17') - 4.3, PLATS.bollar, [0.22, 0.43], false],
  [S('17') - 4.3, S('17') - 1.1, [0.22, 0.43], [-0.58, 0.43], false],
  [S('17') - 1.1, S('17') - 0.1, [-0.58, 0.43], PLATS.gran, false],
  [S('19b') + 0.5, S('19b') + 1.0, PLATS.gran, PLATS['mot-trad'], false],   // utanför bild (trädet i närbild)
  [S('20') + 0.35, S('20') + 1.4, PLATS['mot-trad'], PLATS.trad, true],   // QA 29/11: tittar på trädet och hukar först (0–0,35)
  [S('21') - 0.002, S('21'), PLATS.trad, PLATS['vid-bollar'], false],   // på klippet (förut syntes den glida i trädets vy)
  ...STAPEL.slice(1).flatMap((H, i) => [[H.gar[0], H.gar[1], i ? PLATS['gubbe-h'] : PLATS['vid-bollar'], H.plats, false], [H.bar[0], H.bar[1], H.plats, PLATS['gubbe-h'], false]]),   // rad 22: hämtar och bär bollarna
  [S('22b') + 0.3, S('22b') + 1.6, PLATS['gubbe-h'], PLATS['vid-gubbe'], false],   // 28/11 "closer to bunny": går fram till snögubben medan kameran är nära den
  [G22.gaSten[0], G22.gaSten[0] + GA_STEN, PLATS['vid-gubbe'], PLATS.stenar, false],     // till stenarna (bakom dem: de ligger närmare oss)
  [G22.gaTill[0], SLUT_TILL, PLATS.stenar, PLATS['gubbe-h'], false],                    // med stenarna till snögubbens högra sida
  [G22.gaPinne[0], G22.gaPinne[0] + GA_PINNE, PLATS['gubbe-h'], PLATS['gubbe-v'], false],   // framför snögubben (z 0,31 mot 0,2) till pinnarna vid granarna
  [G22.gaRunt[0], SLUT_RUNT, PLATS['gubbe-v'], PLATS['gubbe-h'], false],                // framför snögubben tillbaka
];
const SKUTT = [SVAR('06b', 10) + 0.45, SVAR('06b', 10) + 1.05];   // två små skutt på stället
const HOPP = [...SKUTT, ...ROLL.map(Q => Q.b + 0.4), STAPEL[2].a + 0.1];   // + ett glatt hopp när varje boll ligger på plats, och upp med den lilla bollen
const GUNG = SVAR('06b', 10) - 0.25;   // QA 29/11 (anticipation): gungar en gång i knäna (0,5 s) före det första skuttet
// stegen följer vägen (som 062 runda 10): fasen räknas ur hur långt kaninen har gått, jämnt antal steg (ca 0,08 per steg),
// så att fötterna inte glider när den börjar och slutar mjukt. Ett steg (en fot i marken) när gaN · gaM passerar ett heltal.
const gaM = (a, b, t) => { const u = k01((t - a) / (b - a)); return 0.15 * u + 0.85 * mjuk(u); };
const gaN = (f, g) => 2 * Math.max(2, Math.round(Math.hypot(g[0] - f[0], g[1] - f[1]) / 0.16));
function kaninPos(t) {
  let [x, z] = GA[0][2], y = 0;
  for (const [a, b, f, g, sk] of GA) { if (t >= b) [x, z] = g; else if (t >= a) { const u = (t - a) / (b - a), m = sk ? mjuk(u) : gaM(a, b, t);
    x = lerp(f[0], g[0], m); z = lerp(f[1], g[1], m); y = sk ? 0.03 * Math.abs(Math.sin(Math.PI * 2 * u)) : 0; } }   // gången: riggens steg gungar kroppen själv (lyft), inget eget gung i otakt
  for (const s of HOPP) if (t > s && t < s + 0.4) y = 0.06 * Math.sin(Math.PI * (t - s) / 0.4);
  return [x, y, z];
}
// stegens tider (fötterna i marken) i gångarna som syns: ett knarr per steg (starta(): extra)
const STEGTID = GA.filter(([a, b, , , sk]) => !sk && b - a > 1).flatMap(([a, b, f, g]) => { const n = gaN(f, g), ut = [];
  for (let k = 1, tt = a; k <= n; k++) { while (tt < b && n * gaM(a, b, tt) < k - 0.02) tt += 1 / 240; ut.push(tt); } return ut; });   // mitt i varje steg: foten sätts ner
const GA_LANG = GA.filter(([a, b, , , sk]) => b - a > 0.3 && sk);   // skutten: riktningsposen (gångarna vänder sig själva i gang())
// gången som filmens gang() (lk-figur, rigg-motor.js): stegklockan följer farten till hälften, stegen och riktningen tonas in och ut
// (figuren vänder sig mot oss i början och slutet), blicken går 0,2 s före; speglas aldrig, armarna som riggens gångarmar
function gang(f, p, t, [a, b, fr, ti]) {
  const d = b - a, tl = t - a, kant = Math.min(tl, d - tl), rs = Math.abs(ti[0] - fr[0]) > 0.1 ? Math.sign(ti[0] - fr[0]) : 0;
  const [, gp] = L.steg(gaN(fr, ti) * gaM(a, b, t) / 2.4, mjuk((kant - 0.2) / 0.3), 0.8 * rs * mjuk((kant - 0.1) / 0.5));   // stegfasen ur vägen (gaM)
  return [{ ...f, titt: [9 * rs * mjuk((kant + 0.2) / 0.3), 2] }, L.blandaPose(p, gp, mjuk((kant + 0.2) / 0.3))];
}
// ett spår där en fot sätts ner i gången (stegklockan i gang(): foten står när steget byter sida), vänster och höger fot om vartannat,
// under fötterna (riggens fötter ca ±90 px = ±0,033 från mitten); syns från nedsättningen, kvar tills boken stängs
const SPAR = [];
for (const [a, b, f, g, sk] of GA) { if (sk || b - a < 1 || a > S('23') || ROLL.some(R => R.a === a)) continue;   // alla gångar som syns (30/11); de efter 07 tonas bort efter en stund
  const d = b - a, rs = Math.sign(g[0] - f[0]); let fore = 0;
  for (let tl = 0.05; tl < d; tl += 1 / 120) { const n = Math.floor(gaN(f, g) * gaM(a, b, a + tl) + 0.02); if (n === fore) continue; fore = n;
    if (tl < 0.35 || tl > d - 0.25) continue;   // inga spår när figuren nästan står still
    const u = mjuk(tl / d), sida = n % 2 ? 1 : -1, m = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.062), sparMat());
    m.rotation.x = -Math.PI / 2; m.rotation.z = -rs * Math.PI / 2;   // tårna i gångriktningen; spåret är bredare i djupled (kameran ser snön snett uppifrån, annars blev det streck)
    m.position.set(lerp(f[0], g[0], u), SIDA + 0.0016, lerp(f[1], g[1], u) + 0.012 + sida * 0.03);
    m.userData.t = a + tl; m.userData.bort = a < S('07') ? STANG : a + tl + 7; scen.add(m); SPAR.push(m); } }
// öronen ploppar ut ur bandet (039): ihoptryckta −14 → ut med en liten efterstudsning
const plopp = (t, a) => t < a ? -14 : t < a + 0.25 ? lerp(-14, 5, mjuk((t - a) / 0.25)) : 5 * Math.exp(-(t - a - 0.25) * 7) * Math.cos((t - a - 0.25) * 14);
const REAKTION = { '22b': 'nyfiken', '22c': 'jatteglad', '22d': 'kawaii', '22e': 'ivrig', '22f': 'jatteglad', '22g': 'nyfiken', '22h': 'forvanad', '22i': 'kawaii', '22j': 'skrattar', '22k0': 'ivrig', '22k': 'kawaii', '22l': 'jatteglad', '22m': 'skrattar', '06': 'jatteglad', '06b': 'kawaii', '06c': 'glad', '07b': 'nyfiken', '09': 'kawaii', '10': 'jatteglad', '11': 'forvanad',
  '12b': 'skrattar', '13': 'kawaii', '14': 'jatteglad', '15': 'ivrig', '15b': 'jatteglad', '15c': 'skrattar', '16': 'kawaii', '16b': 'jatteglad',
  '17': 'fnissig', '18': 'nyfiken', '20': 'jatteglad', '21': 'nyfiken', '22': 'skrattar', '23': 'jatteglad', '23b': 'kawaii', '23c': 'jatteglad' };
function kaninen(t) {
  const r = rad(t), tl = t - r.s, id = r.id, B = n => L.blanda('neutral', n, 1);
  let f = B('glad'), p = { ...L.POSE0, armar: [0, 0], fram: [0, 0] };
  [f, p] = L.vila(f, p, t); p = { ...p, armar: p.armar || [0, 0], fram: p.fram || [0, 0] };
  switch (id) {
    case '06': { const st = GA[0][1], se = k01((t - st - 0.05) / 0.7), om = Math.sin(Math.PI * 2 * se) * (se < 1);
      f = { ...B('glad'), titt: [14 * om, 3] }; p.rikt = 0.3 * om; p.strack = -0.02 * bump(st, st + 0.35, t, 0.12);   // sätter sig lite när den stannar
      f = L.blanda(f, 'jatteglad', mjuk((t - st - 0.6) / 0.4)); const [a, d] = VINK('06', 9, 2.2); [f, p] = vink(f, p, t - a, d); break; }
    case '06b': { const s = SVAR('06b', 10); f = { ...B('nyfiken'), titt: [14 * Math.sin(tl * 1.6) * (1 - mjuk((t - s + 0.6) / 0.5)), 6 * (1 - mjuk((t - s + 0.6) / 0.5))] };
      p.rikt = 0.35 * Math.sin(tl * 1.6) * (1 - mjuk((t - s + 0.6) / 0.5)); f = L.blanda(f, 'jatteglad', bump(s, s + 1.6, t)); break; }
    case '06c': f = { ...B('glad'), titt: [10, 4] }; break;
    case '07': case '07b': { const k = mjuk((t - S('07') - 0.8) / 0.8); f = L.blanda(f, { ...B('nyfiken'), titt: [0, -12] }, 0.5 * bump(S('07') - 0.5, S('07') + 1.3, t));   // tittar upp på flingorna (de landar före repliken)
      f = L.blanda(f, 'ledsen', 0.3 * k); p.oron = [10 * k, 10 * k]; p = L.blandaPose(p, 'magen', 0.7 * k);
      if (id === '07b') { f = L.blanda(f, { ...B('nyfiken'), titt: [0, 0] }, 0.5); [f, p] = nick(f, p, t - SVAR('07b', 14));
        f = L.blanda(f, B('nyfiken'), mjuk((t - MAL('07b', 15) - LN(15)) / 0.3)); } break; }
    case '08': f = L.blanda(B('nyfiken'), 'glad', 0.3); f.titt = [-12, 8]; p.rikt = -0.35; p.oron = [8, 8]; break;
    case '09': f = L.blanda(L.blanda(B('nyfiken'), 'kawaii', mjuk((t - PB_KLAR) / 0.4)), 'jatteglad', bump(PB_UPP, PB_UPP + 1.4, t)); f.titt = [-12, 6]; p.rikt = -0.35; p.oron = [8 * (1 - mjuk((t - PB_UPP) / 0.5)), 8 * (1 - mjuk((t - PB_UPP) / 0.5))]; break;
    case '10': [f, p] = nick({ ...f, titt: [0, 0] }, p, t - SVAR('10', 18)); break;
    case '11': { const u = k01((t - PB_GLID[0]) / (PB_GLID[1] - PB_GLID[0])), se = mjuk((t - PB_SATS[0] + 0.1) / 0.35);   // tittar upp mot bandet och sträcker på sig innan det lyfter
      f = { ...B('nyfiken'), titt: [lerp(-12, 0, mjuk(u)), lerp(lerp(6, -4, se), -14, mjuk(u))] };
      p.upp = Math.max(0.4 * mjuk(u), 0.25 * se) * (1 - mjuk((t - PB_PA - 0.2) / 0.4)); p.strack = (p.strack || 0) + 0.02 * se * (1 - mjuk(u)); f = L.blanda(f, 'forvanad', mjuk((t - PB_PA + 0.1) / 0.3)); break; }
    case '12': { f = L.blanda(B('forvanad'), { ...B('nyfiken'), titt: [-12, -14] }, mjuk((t - PLOPP[0] - 0.1) / 0.4)); p.luta = 4 * mjuk((t - PLOPP[0] - 0.2) / 0.5); p.upp = 0.35 * mjuk((t - PLOPP[0] - 0.1) / 0.4); break; }
    case '12b': f = L.blanda({ ...B('nyfiken'), titt: [-12, -14] }, 'fnissig', mjuk((t - PLOPP[1] - 0.2) / 0.3)); p.upp = 0.35 * (1 - mjuk((t - PLOPP[1]) / 0.4)); break;
    case '13': { const k = bump(SVAR('13', 22) - 0.1, MAL('13', 23) + 0.3, t, 0.4); f = L.blanda(f, { ...B('glad'), glad: [1, 1], streck: 0 }, k); p.luta = (p.luta || 0) + 3 * k;
      p.oron = [-8 * mjuk((t - S('13') - 0.3) / 0.8), -8 * mjuk((t - S('13') - 0.3) / 0.8)]; break; }
    case '14': { const k = bump(SNO_BOJ, SNO_BOJ + PLOCK, t, 0.15);
      f = { ...B('nyfiken'), titt: [-12, 8] };
      const [, p1] = L.ARMROR.plockaUpp(k01((t - SNO_BOJ) / PLOCK) * PLOCK, PLOCK, { fri: [180, FOT, 0], hand: 0, boj: L.HAND.golv });
      p = L.blandaPose(p, p1, k); p.luta = 0; p.boj = 0; p.rikt = -0.4;
      [f, p] = nick(f, p, t - SVAR('14', 24)); break; }
    case '15': case '15b': case '15c': { const R0 = ROLL[['15', '15b', '15c'].indexOf(id)], k = bump(R0.a - 0.2, R0.b + 0.15, t, 0.3);
      p = L.blandaPose(p, 'vanster', k); p.armar = [p.armar[0] + 18 * k, p.armar[1] + 18 * k]; p.luta = (p.luta || 0) - 3 * k; f = { ...B('glad'), titt: [-14, 6] };
      f = L.blanda(f, 'jatteglad', bump(R0.b, R0.b + 1.2, t)); break; }
    case '16': case '16b': f = { ...B('glad'), titt: [-14, 6] }; p.rikt = -0.4; break;
    case '17': { const land = mjuk((t - TU.land) / 0.2), sk = TU.skak;
      f = L.blanda(B('glad'), { ...B('forvanad'), titt: [0, -16] }, land * (1 - mjuk((t - sk - 0.2) / 0.3))); p.upp = 0.4 * land * (1 - mjuk((t - sk) / 0.3));
      if (t > TU.land + 0.45 && t < TU.land + 0.6) f = { ...f, sov: 1 };   // chock och paus (QA 29/11): stora ögon och en blink i den tysta pausen
      if (t > sk && t < sk + 1.2) [f, p] = L.skakaHuvud(f, p, t - sk, 1.2, 1.0);
      f = L.blanda(f, 'fnissig', mjuk((t - sk - 1.0) / 0.3)); break; }
    // 19: lyssnarposen från 18 tonar ut medan kameran glider till trädet
    case '18': case '19': { const k = id === '18' ? mjuk((tl - 0.1) / 0.25) : 1 - mjuk(tl / 0.5);
      // Sanna 30/11, 2:27: kaninen blir tydligt överraskad av pipen och behåller minen under gisspausen.
      f = L.blanda(B('nyfiken'), { ...B('forvanad'), ogonS: [1.38, 1.32], brynY: [-16, -16], mun: [12, 16, 0, 466], titt: [12, -6] }, k);
      p.rikt = 0.35 * k; p.oron = [-10 * k, 14 * k]; p.luta = 2 * k; p.upp = 0.3 * k; p.strack = (p.strack || 0) + 0.015 * k; break; }
    case '20': { f = { ...B('glad'), titt: [12, -14] }; p.upp = 0.45 * mjuk((tl - 1.4) / 0.4); p.rikt = 0.3;
      p = L.blandaPose(p, 'huka', 0.9 * bump(S('20') - 0.05, S('20') + 0.4, t, 0.15));   // QA 29/11: tittar på trädet och hukar före skuttet
      const a = SVAR('20', 35) - 0.1; [f, p] = vink(f, p, t - a, 2.0); f = L.blanda(f, 'jatteglad', bump(a, a + 2.0, t)); break; }
    case '21': f = { ...B('nyfiken'), titt: [-14, 6] }; p.rikt = -0.45; break;
    case '22': { f = L.blanda({ ...B('nyfiken'), titt: [-14, 0] }, 'jatteglad', mjuk((t - GUBBE_UPP) / 0.3)); p.rikt = -0.45;
      break; }
    case '22b': f = { ...B('nyfiken'), titt: [-14, -4] }; p.rikt = -0.45; p.luta = 3 * mjuk((tl - 1.2) / 0.5); break;
    // tittar åt vänster, vänder sig åt höger och får syn på stenarna (förvånad), blir jätteglad på Malins "stenar"
    case '22c': { const k = mjuk((tl - 0.5) / 0.6), se = bump(G22.seSten, G22.seSten + 0.8, t, 0.25);
      f = L.blanda({ ...B('nyfiken'), titt: [lerp(-14, 12, k), lerp(-2, 9, k)] }, { ...B('forvanad'), titt: [12, 9] }, se);
      f = L.blanda(f, 'jatteglad', 0.7 * mjuk((t - MAL('22c', 50) - ORD.stenar) / 0.4)); p.rikt = lerp(-0.4, 0.35, k); break; }
    case '22d': f = L.blanda({ ...B('glad'), titt: [-12, -8] }, 'kawaii', mjuk((t - FLYG.oga[1][1] - 0.2) / 0.4)); break;
    case '22e': { const k = mjuk((tl - 0.2) / 0.6); f = L.blanda({ ...B('nyfiken'), titt: [-14 * k, 4] }, 'glad', 0.5 * mjuk((t - MAL('22e', 51)) / 0.4)); p.rikt = -0.4 * k; break; }
    case '22f': f = L.blanda({ ...B('glad'), titt: [12, -2] }, 'jatteglad', mjuk((t - FLYG.arm[1][1] - 0.1) / 0.4)); break;
    case '22g': f = { ...B('nyfiken'), titt: [-14, -6] }; p.rikt = -0.45; p.luta = 4 * mjuk((tl - 0.1) / 0.4); break;   // ingen näsa: tittar och lutar huvudet före Malins replik (0,8; QA 29/11)
    case '22h': f = L.blanda({ ...B('nyfiken'), titt: [-6, -14 * mjuk((tl - 0.4) / 0.6)] }, 'forvanad', 0.5 * bump(0.6, 2.2, tl, 0.4)); p.rikt = -0.3; break;   // tittar upp på kritan
    case '22i': f = L.blanda({ ...B('forvanad'), titt: [-6, -14] }, 'jatteglad', mjuk((tl - 0.6) / 0.4)); [f, p] = nick(f, p, t - SVAR('22i', 18)); break;
    case '22j': f = L.blanda({ ...B('glad'), titt: [-10, -10] }, 'skrattar', mjuk((t - POP.morot - 0.2) / 0.4)); break;
    case '22k0': f = { ...B('nyfiken'), titt: [-6, -14] }; p.rikt = -0.3; break;   // tittar upp på kritan
    case '22k': f = L.blanda({ ...B('kawaii'), titt: [-14, -4] }, { ...B('forvanad'), titt: [-14, -2] }, bump(POP.halsduk - 0.05, POP.halsduk + 0.7, t, 0.2)); p.rikt = -0.4; break;   // tittar på halsduken när den poppar (QA 29/11)
    case '22l': { const k0 = KLAPP0; f = L.blanda({ ...B('nyfiken'), titt: [-14, 0] }, 'jatteglad', mjuk((t - POP.fin) / 0.3)); p.rikt = -0.45 * (1 - mjuk((t - k0) / 0.4));
      if (t > k0 && t < k0 + 3) p = L.blandaPose(p, L.ROR.klappa(t - k0)[1], 1); break; }   // riggens klapp: händerna möts på k0 + 1,0, 1,5 och 2,0 s (klappljuden i rader.mjs)
    // snögubben blinkar åt kaninen: förvånad (lite upp), sedan skrattar den när snögubben vinkar
    case '22m': { const w = bump(LEV.wink[0] - 0.1, LEV.vink[0] + 0.2, t, 0.3); f = L.blanda({ ...B('glad'), titt: [-14, -4] }, { ...B('forvanad'), titt: [-14, -6] }, w);
      f = L.blanda(f, 'skrattar', mjuk((t - LEV.vink[0] - 0.3) / 0.4)); p.rikt = -0.4; p.upp = 0.4 * w; break; }
    // hej då (Sanna 2/12): glad mot oss, lyssnar på frågan och svarar med en nick, myser på "Ja, vad skönt!"
    case '23': f = L.blanda({ ...B('glad'), titt: [0, 0] }, 'jatteglad', mjuk((tl - 0.6) / 0.5)); break;
    case '23b': f = L.blanda({ ...B('nyfiken'), titt: [0, 0] }, 'jatteglad', mjuk((t - SVAR('23b', 56) - 0.3) / 0.4)); [f, p] = nick(f, p, t - SVAR('23b', 56)); break;
    case '23c': f = L.blanda(L.blanda({ ...B('jatteglad'), titt: [0, 0] }, 'kawaii', bump(MAL('23c', 57), MAL('23c', 58) - 0.2, t, 0.35)), 'glad', 0.4 * mjuk((t - MAL('23c', 58)) / 0.4)); break;
  }
  if (id === '25') [f, p] = vink({ ...B('jatteglad') }, p, t - MAL(id, 62) - 0.1, r.d - 0.5, true);   // vinkar från "hej då" (2/12)
  // plockar upp (riggens plockaUpp, böjposen HAND.golv): stenarna med vänster tass, pinnarna en i taget
  for (const [a, h] of [[G22.plockSten, 0], [G22.plockPinne, 1], [G22.plockPinne + PLOCK, 0]]) { const w = bump(a, a + PLOCK, t, 0.25); if (w <= 0) continue;
    const tl2 = k01((t - a) / PLOCK) * PLOCK, o = { fri: [h ? 844 : 180, FOT, 0], hand: h, boj: h === 1 ? { ...L.HAND.golv, luta: 4, boj: 6 } : L.HAND.golv };
    let [f1, p1] = L.ARMROR.plockaUpp(tl2, PLOCK, o);
    f = L.blanda(f, f1, w); p = L.blandaPose(p, p1, w); if (a >= G22.plockPinne) { p.luta = 0; p.boj = 0; } }
  // sträcker sig mot snögubben med tassen som håller saken (riktningsposen med båda armarna på den sidan, armen upp)
  for (const [a, b, h, at] of SATT) { const k = bump(a, b, t, 0.35); if (k <= 0) continue;
    p.rikt = lerp(p.rikt || 0, 0.7 * at, k); p.bada = Math.max(p.bada || 0, k); const ar = [...p.armar]; ar[h] += 65 * k; p.armar = ar;
    p.luta = (p.luta || 0) + 1.5 * at * k; p.strack = (p.strack || 0) + 0.03 * k; f = L.blanda(f, { ...f, titt: [12 * at, -8] }, k); }
  // öronen: ihoptryckta under bandet tills de ploppar ut ett i taget (bildens vänstra först)
  if (t >= PB_PA - 0.35 && t < S('13')) { const k = mjuk((t - PB_PA + 0.35) / 0.35); p.oron = [lerp(p.oron[0], plopp(t, PLOPP[0]), k), lerp(p.oron[1], plopp(t, PLOPP[1]), k)]; }
  // fryser: darrar lätt
  const darr = bump(DARR[0], DARR[1], t, 0.3); if (darr > 0) { p.luta = (p.luta || 0) + darr * 1.2 * Math.sin(2 * Math.PI * 7 * t); p.strack = (p.strack || 0) - 0.02 * darr; }
  { const w = GA.find(([a, b, , , sk]) => !sk && b - a > 0.3 && t > a - 0.2 && t < b + 0.2); if (w) [f, p] = gang(f, p, t, w); }   // riktiga steg
  // knuffar (rad 15) och bär bollarna (rad 22): riktningsposen med båda armarna mot bollen, också medan den går
  for (const R of ROLL) { const k = bump(R.a - 0.15, R.b + 0.2, t, 0.25); if (k > 0) { p.rikt = lerp(p.rikt || 0, -0.8, k); p.bada = Math.max(p.bada || 0, k); p.armar = p.armar.map(a => a + 12 * k); p.luta = (p.luta || 0) - 4 * k; } }
  STAPEL.slice(1).forEach(H => { const k = bump(H.gar[1] - 0.15, H.a + H.d + 0.2, t, 0.25); if (k <= 0) return; const hu = bump(H.gar[1], H.lyft[1], t, 0.3), up = bump(H.a - 0.15, H.a + H.d + 0.1, t, 0.25);
    p = L.blandaPose(p, 'huka', 0.75 * hu); p.rikt = lerp(p.rikt || 0, -0.8, k); p.bada = Math.max(p.bada || 0, k); p.armar = p.armar.map(a => a + (10 + 45 * up) * k); p.strack = (p.strack || 0) + 0.04 * up;
    f = { ...f, titt: [-14, lerp(6, -10, up)] }; });
  const gr = gaRikt(GA_LANG, t, 0.8); if (gr) { p.rikt = gr; f = { ...f, titt: [12 * Math.sign(gr), 2] }; }   // går i riktningsposen, speglas aldrig
  for (const s of HOPP) { p = L.blandaPose(p, 'huka', bump(s - 0.25, s + 0.02, t, 0.12) + 0.6 * bump(s + 0.38, s + 0.6, t, 0.1)); }
  p = L.blandaPose(p, 'huka', 0.55 * bump(GUNG, GUNG + 0.5, t, 0.22));   // gungar i knäna före skutten
  // snöbollarna: tar sats före varje rullning (hukar, armarna bakåt), sedan knuffen (riktningsposen i case '15')
  for (const R of ROLL) { const s = bump(R.a - 0.45, R.a + 0.05, t, 0.15); if (s > 0) { p = L.blandaPose(p, 'huka', 0.7 * s); p.armar = [p.armar[0] - 12 * s, p.armar[1] - 12 * s]; } }
  // reaktionsslaget tonar ut 0,35 s in i nästa rad (förut slutade det tvärt på radgränsen, och det syntes där kameran glider i stället för att klippa)
  const reak = (rr, x) => { const RE = rr.id === '16b' && t > S('17') - 4.8 ? null : REAKTION[rr.id], k = RE ? bump(rr.d - GLES - 0.15, rr.d + 0.35, x, 0.3) : 0; if (k > 0) { f = L.blanda(f, RE, 0.9 * k); p.luta = (p.luta || 0) + (RAD.indexOf(rr) % 2 ? 2.5 : -2.5) * k; } };
  const fo = RAD[RAD.indexOf(r) - 1]; reak(r, tl); if (fo && tl < 0.4) reak(fo, tl + fo.d);
  p.strack = (p.strack || 0) + 0.006 * Math.sin(t * 2.4);   // andas
  return [renaOgon(BL, f, t), p];
}

// räcka (som riggens rack i sakRita): i upplockningen glider armen i ett stycke tills tassen ligger på saken i snön
const RACK_MAX = 25;   // px i figurens ruta: längre räcker riggens arm inte utan att lossna från axeln (QA 29/11)
const rackK = tl => { const d = PLOCK, e = (a, b) => mjuk(k01((tl - a) / (b - a))); return e(0.26 * d, KONTAKT) * (1 - e(KONTAKT + 0.12 * d, 0.9 * d)); };
function racka(t) { if (!LIGG) return;
  for (const [a, par] of [[G22.plockSten, [['l', [0, 1]]]], [G22.plockPinne, [['r', [2]]]], [G22.plockPinne + PLOCK, [['l', [3]]]]]) { const r = rackK(t - a); if (r <= 0 || t > a + PLOCK) continue;
    for (const [n, ix] of par) { const w = ix.map(i => LIGG[i]).reduce((q, v) => q.add(v), v3()).multiplyScalar(1 / ix.length), E = KANKORT.ENHET;
      const mal = [512 + (w.x - kanin.position.x) / E, FOT - (w.y - kanin.position.y) / E], h = handFig(n), lang = Math.hypot(mal[0] - h[0], mal[1] - h[1]);
      const kl = Math.min(1, RACK_MAX / Math.max(lang, 1e-6)), dx = (mal[0] - h[0]) * r * kl, dy = (mal[1] - h[1]) * r * kl;   // QA 29/11: högst 25 px från axeln, annars lossnar armen
      G.querySelectorAll(':scope > g > .arm-' + n).forEach(e => e.setAttribute('transform', `translate(${dx.toFixed(1)} ${dy.toFixed(1)}) ${e.getAttribute('transform') || ''}`)); } } }
// Böjer överkroppen mot snön eller en pinne i taget; ben och fötter står kvar. Samma transform på kropp, öron och armar behåller alla fästen.
function bojOverkropp(t) {
  let v = -38 * bump(SNO_BOJ + 0.15, SNO_BOJ + PLOCK - 0.15, t, 0.55);
  for (const [a, sida] of [[G22.plockPinne, 1], [G22.plockPinne + PLOCK, -1]])
    v += sida * 38 * bump(a + 0.15, a + PLOCK - 0.15, t, 0.55);
  if (Math.abs(v) < 1e-6) return;
  G.querySelectorAll(':scope > g > .kropp, :scope > g > [class^="ear-"], :scope > g > [class^="arm-"], :scope > g > .tail')
    .forEach(e => e.setAttribute('transform', `translate(0 ${(25 * Math.abs(v) / 38).toFixed(3)}) rotate(${v.toFixed(3)} 512 800) ${e.getAttribute('transform') || ''}`));
}
async function ritaKanin(t) {
  const [f, p] = kaninen(t); L.rita(G, f, p); bojOverkropp(t); racka(t);
  // bandet: glider ner över öronen (150 px på 0,45 s), sitter kvar till slutet
  const band = t >= PB_GLID[1]; $('band').setAttribute('display', band ? 'inline' : 'none');
  if (band) $('band').setAttribute('transform', `translate(0 ${(-150 * (1 - mjuk((t - PB_GLID[1]) / 0.45))).toFixed(1)})`);
  // öronen trycks ner under bandet när det glider på (180 px ner, 30° inåt: helt dolda bakom huvudet och bandet) och ploppar upp ett i taget
  [['l', 350, 300, 1], ['r', 675, 305, -1]].forEach(([s, px, py, v], i) => {
    const g = mjuk((t - PB_GLID[1]) / 0.45) * (1 - reser((t - PLOPP[i]) / 0.25));
    G.querySelector('.ora-in-' + s).setAttribute('transform', Math.abs(g) < 1e-3 ? '' : `translate(0 ${(180 * g).toFixed(1)}) rotate(${(30 * v * g).toFixed(2)} ${px} ${py})`); });
  // frosten och flingorna på öronspetsarna
  const fr = 0.85 * mjuk((t - FROST[0]) / 1.2) * (1 - mjuk((t - FROST[1]) / 1.0));
  G.querySelectorAll('.frost').forEach(e => e.setAttribute('opacity', fr.toFixed(3)));
  G.querySelectorAll('.flk').forEach(e => { const i = +e.dataset.i, x0 = +e.dataset.x, y0 = +e.dataset.y, a = ORONSNO[0] + i * ORON_MELLAN, u = k01((t - a) / 0.9), av = k01((t - ORONSNO[1] - i * 0.05) / 0.6);
    const vis = t > a && av < 1; e.setAttribute('display', vis ? 'inline' : 'none'); if (!vis) return;
    e.setAttribute('transform', `translate(${(x0 + 30 * Math.sin(u * 5 + i) * (1 - u) + 40 * av).toFixed(1)} ${(y0 - 160 * (1 - mjuk(u)) + 220 * av * av).toFixed(1)}) scale(${(0.6 + 0.4 * mjuk(u)).toFixed(2)})`);
    e.setAttribute('opacity', (1 - av).toFixed(2)); });
  await KANKORT.textur(t);
}

// ---- korten: upp när boken öppnas, ner när den stängs (det främsta först, så att inget går genom något) ----
const FALL = fallning(satt, OPPNA, STANG, { ner: SLUTET.ner, parm: SLUTET.parm, slag: true });   // slutet ur uppslag.js (Sanna 28/11 "more snappy")
const ORDNING = FALL.upp([...BAK, ...GRANAR, TRADET, ...FRAM]);
KANKORT.upp = KANIN_UPP - 0.6; SNOGUBBEN.upp = PROVSNO - 0.6;   // står redan när de syns (kaninen utanför bild; bollarna står upp i gruppen GUBB från första rullningen)
KANKORT.z = PLATS['gubbe-h'][1];   // där kaninen står när boken stängs
FALL.ner([...ORDNING, KANKORT, SNOGUBBEN]);

// ---- kritan ritar ----
// mindre gnistor i hela avsnittet (Sanna 28/11: "smaller sparkles overall"): bara i 064. verktyg/kritan-ritar.js och uppslag.js är delade med
// 062, 063 och 065, så den globala gnistor() lindas här: stjärnorna × 0,6 runt sin mitt, utspridda lite tätare (× 0,85)
{ const G0 = window.gnistor, GN = 0.6, SPRID = 0.85;
  window.gnistor = (cx, cy, R, t, n) => `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${GN}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})">${G0(cx, cy, R * SPRID / GN, t, n)}</g>`; }
// ---- sakerna kaninen hittar (rad 22c–22j): platta kort i världen. De ligger i snön, följer tassen (riggens hand, HAND l/r i armens
// egen transform) när kaninen bär dem, flyger i en låg båge framför allt annat till sin plats och byts där mot snögubbens del (GDEL) ----
const MK = { x: -0.16, y: SIDA + 0.36, z: 0.34, w: 0.14 }, MOROT_KLAR = S('22i') + 0.6;
const MOROTKORT = kort(MOROT, MK.w * MOROT.image.height / MOROT.image.width, MK.x, MK.z, { y: MK.y, flik: false });
// halsduken (Sanna 30/11): kritan ritar den där moroten ritades, sedan glider den till snögubbens hals
const HK = { x: -0.08, y: SIDA + 0.345, z: 0.34, w: 0.15 }, HALS_KLAR = S('22k') + 0.6, HK_I = await bild(GD + 'halsduk.png'), HK_URL = await dataUrl(GD + 'halsduk.png');
const HALSKORT = kort(HALSDUK, HK.w * HALSDUK.image.height / HALSDUK.image.width, HK.x, HK.z, { y: HK.y, flik: false });
const sakKort = (map, w, ox = 0.5) => { const h = w * map.image.height / map.image.width, g = new THREE.PlaneGeometry(w, h); g.translate((0.5 - ox) * w, 0, 0);
  const m = new THREE.Mesh(g, mat(map, { alphaTest: 0.5, side: THREE.DoubleSide })); m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 }); m.visible = false; scen.add(m); return { m, w, h }; };
// [kort, hand ('l'/'r'), upplockning, flygning, målet i GUBB, spegel, vinkeln på snögubben, plats i tassen [dx, dy]]
const SAKER = [
// Stenarna ligger på STENDRIVA. Pinnarna ligger plant på snön; kaninen böjer överkroppen åt var sin sida och tar en i taget (30/11).
// ligg/bar: pinnens vinkel på marken och i tassen (uppåt och utåt); varv: flygningen vrider sig över toppen
  ...[0, 1].map(i => ({ k: sakKort(STEN[i], STEN_W * GS), n: 'l', plock: G22.plockSten, flyg: FLYG.oga[i], mal: v3(OGON[i][0], OGON[i][1], 0.012), sx: 1, rz: 0, dx: i ? 0.011 : -0.011, ligg: 0, bar: 0, varv: 0, dz: 0.012 })),
  ...[0, 1].map(i => ({ k: sakKort(KVIST, 0.085 * GS, 0.03), n: i ? 'l' : 'r', plock: G22.plockPinne + i * PLOCK, flyg: FLYG.arm[i], mal: v3(ARMAR[i][0], ARMAR[i][1], 0.0012), sx: ARMAR[i][3], rz: ARMAR[i][2], dx: 0, dz: 0.006,
    ligg: i ? -0.18 : 0.22, bar: i ? Math.PI / 2 + 0.5 - 2 * Math.PI : -Math.PI / 2 - 0.5, varv: i ? -2 * Math.PI : 0 })),
];
const MUNSTEN = MUN.map((M, i) => sakKort(STEN[i % 2], MUN_W * GS));
const handFig = n => { const armar = [...G.querySelectorAll(':scope > g > .arm-' + n)], arm = armar.find(e => e.getAttribute('opacity') !== '0') || armar[0];
  const M = DOMMatrix.fromMatrix($('kort').getScreenCTM()).inverse().multiply(DOMMatrix.fromMatrix(arm.getScreenCTM())), q = M.transformPoint(new DOMPoint(...L.HAND[n])); return [q.x, q.y]; };
const handV = n => fig2varld(handFig(n), kanin.position).add(v3(0, 0, 0.004));
let SNO_LIGG = null;
let LIGG = null;   // var sakerna ligger: där tassen når i upplockningen, lite under den (racka, högst 25 px) (räknas en gång ur riggen, kaninen på sin plats)
function liggPlatser() { if (LIGG) return LIGG; const spar = kanin.position.clone();
  LIGG = SAKER.map(D => { const pl = D.plock === G22.plockSten ? PLATS.stenar : PLATS['gubbe-v']; kanin.position.set(pl[0], KANKORT.y, pl[1]);
    const [f, p] = kaninen(D.plock + KONTAKT); L.rita(G, f, p); bojOverkropp(D.plock + KONTAKT); const h = handV(D.n);
    return v3(h.x + D.dx, D.plock === G22.plockSten ? h.y - 20 * KANKORT.ENHET : SIDA + 0.003, h.z + D.dz); });
  { const [x, y, z] = kaninPos(PROVSNO); kanin.position.set(x, KANKORT.y + y, z);
    const [f, p] = kaninen(PROVSNO); L.rita(G, f, p); bojOverkropp(PROVSNO);
    SNO_LIGG = handV('l').add(v3(0.012, 0, 0.012)); SNO_LIGG.y = SIDA + 0.001; }
  kanin.position.copy(spar); return LIGG; }
function sakerna(t) {
  const L0 = liggPlatser();
  SAKER.forEach((D, i) => { const m = D.k.m, ta = D.plock + KONTAKT, [f0, f1] = D.flyg;
    const fram = i < 2 ? S('07b') : OPPNA + 1.2;   // stenarna först när drivan har vuxit, medan närbilden på kaninen håller dem utanför bild (Sanna 30/11, 0:24: de svävade före snön)
    m.visible = t > fram && t < f1 && t < STANG; if (!m.visible) return;
    const vax = mjuk((t - fram) / 0.4); m.scale.set(D.sx * vax, vax, 1); m.rotation.set(0, 0, 0);
    const hand = t >= ta ? handV(D.n).add(v3(D.dx, 0, 0)) : null;
    if (t < ta) { m.position.copy(L0[i]); m.rotation.z = D.ligg; if (i >= 2) m.rotation.x = -Math.PI / 2; }
    else if (t < f0) { m.position.copy(L0[i].clone().lerp(hand, mjuk((t - ta) / 0.25))); m.rotation.z = lerp(D.ligg, D.bar, mjuk((t - ta) / 0.5)); if (i >= 2) m.rotation.x = lerp(-Math.PI / 2, 0, mjuk((t - ta) / 0.35)); }   // dras upp ur snön
    else { GUBB.updateMatrixWorld(true); const mal = GUBB.localToWorld(D.mal.clone()), u = (t - f0) / (f1 - f0), e = mjuk(u);
      m.position.set(lerp(hand.x, mal.x, e), lerp(hand.y, mal.y, e) + 0.03 * Math.sin(Math.PI * u), lerp(hand.z, mal.z, e) + 0.03 * Math.sin(Math.PI * u));   // framför allt, aldrig genom bollarna
      m.rotation.z = lerp(D.bar, D.rz + D.varv, e); } });
  MUN.forEach((M, i) => { const m = MUNSTEN[i].m, u = (t - M.f[0]) / (M.f[1] - M.f[0]); m.visible = u > 0 && u < 1; if (!m.visible) return;
    GUBB.updateMatrixWorld(true); m.position.copy(handV('l').lerp(GUBB.localToWorld(v3(M.x, M.y, 0.0122)), mjuk(u))).add(v3(0, 0.015 * Math.sin(Math.PI * u), 0.03 * Math.sin(Math.PI * u))); });
  { const m = HALSKORT.m, a = S('22k') + 1.8, b = POP.halsduk; m.visible = t >= HALS_KLAR - 0.05 && t < b; m.castShadow = false;
    if (m.visible) { GUBB.updateMatrixWorld(true); const sN = 580 * KM * GS / HK.w, e = mjuk((t - a) / (b - a)), sk = lerp(1 + 0.06 * bump(HALS_KLAR, HALS_KLAR + 0.35, t, 0.12), sN, e), mal = GUBB.localToWorld(v3(...HALS)), h = HK.w * HALSDUK.image.height / HALSDUK.image.width;
      m.scale.setScalar(sk); const q = (t - a) / (b - a), ex = mjuk(q / 0.65), ey = mjuk((q - 0.35) / 0.65); m.position.set(lerp(HK.x, mal.x, ex), lerp(HK.y, mal.y - h * sN / 2, ey) + 0.03 * Math.sin(Math.PI * e), lerp(HK.z, mal.z, e) + 0.03 * Math.sin(Math.PI * e)); } }
  // moroten: står i luften där kritan ritade den, studsar på fyllningen, glider ner i kaninens vänstra tass och flyger till snögubbens ansikte (näsan)
  { const K = MOROTKORT, m = K.m, [a, b] = FLYG.tass, [c, d] = FLYG.nasa; m.visible = t >= MOROT_KLAR - 0.05 && t < d; m.castShadow = false; if (!m.visible) return;
    const s0 = 1 + 0.06 * bump(MOROT_KLAR, MOROT_KLAR + 0.35, t, 0.12), sT = 0.6, h = K.h ?? (MK.w * MOROT.image.height / MOROT.image.width);
    const ihand = sk => handV('l').add(v3(0, -h * sk / 2, 0.004));
    if (t < a) { m.position.set(K.x, K.y, K.z); m.scale.setScalar(s0); }
    else if (t < c) { const u = mjuk((t - a) / (b - a)), H = ihand(sT); m.position.set(lerp(K.x, H.x, u), lerp(K.y, H.y, u) + 0.02 * Math.sin(Math.PI * u), lerp(K.z, H.z, u)); m.scale.setScalar(lerp(1, sT, u)); }
    else { GUBB.updateMatrixWorld(true); const u = (t - c) / (d - c), e = mjuk(u), sN = NASA_W * GS / 0.82 / MK.w, H = ihand(sT);
      const r = GUBB.localToWorld(v3(0.004, NASA_Y, 0.0135)), mal = v3(r.x + 0.32 * MK.w * sN, r.y - h * sN / 2, r.z + 0.004);   // kortets fot mitt under, blasten in i snön
      m.position.set(lerp(H.x, mal.x, e), lerp(H.y, mal.y, e) + 0.03 * Math.sin(Math.PI * u), lerp(H.z, mal.z, e) + 0.03 * Math.sin(Math.PI * u)); m.scale.setScalar(lerp(sT, sN, e)); } }
}
// siffrorna 1, 2, 3 på "En, två, tre snöbollar" (rad 16b): det delade klistermärket (verktyg/klistermarke.js) som 063 och 065, snett ovanför sin boll, aldrig över den
const R16 = [MAL('16b', 28) + ORD.en, MAL('16b', 28) + ORD.tva, MAL('16b', 28) + ORD.tre];
function siffror(t) { let h = ''; const slut = S('17') - 5.1;
  R16.forEach((a, i) => { if (t < a - 0.2 || t > slut) return; const [bx, bz, bh] = BOLLPOS[i], p = v3(bx + 0.025, SIDA + bh * GS + 0.045, bz + 0.03), [x, y] = KR.skarm(p), [, y2] = KR.skarm(p.clone().add(v3(0, 0.065, 0)));
    h += klistermarke(t, { x, y, d: Math.abs(y - y2), t0: a, t1: slut, siffra: String(i + 1), tilt: [-5, 4, -4][i], ritFran: -0.12 }); }); return h; }   // ritFran: siffran börjar ritas när märket landar (förut en tom skiva i 0,2 s, QA 29/11)
const KR = kritan(cam);
{ const a = S('03'), b = S('04'), c = S('08'), d = S('09');
  // ritar under båda replikerna (ca 3,8 s, regel 5: 2–4,5 s; förut 2,1 s och kritan for runt) och är klar när frågan är ställd: sedan gisspausen
  const fa = MAL('03', 5) + LN(5) - 0.1;
  KR.teckning('flinga', FLINGA_URL, FLINGA_DRAG, ruta(FLINGA_I), () => FLINGAN,
    { in: [a + 0.1, a + 0.5], rit: [a + 0.6, fa], vanta: [fa + 0.15, b - 0.1], ut: [b + 0.1, b + 0.9] }, [b + 0.05, FL_KLAR], [240, 40]);
  // pannbandet: ritas på ca 3,4 s (förut 1,8 s), sedan gisspausen (rad 08 fick 1,2 s till)
  const pa_ = c + 0.6 + 3.4;
  KR.teckning('pannband', PB_URL, KONTUR.pannband, ruta(PB_RIT), () => PBKORT.m,
    { in: [c + 0.1, c + 0.5], rit: [c + 0.6, pa_], vanta: [pa_ + 0.15, d - 0.1], ut: [d + 0.1, d + 0.9] }, [d + 0.05, PB_KLAR], [-300, -90]);
  // moroten (rad 22h–22i): ritas stående i luften över kaninen och snögubben, gisspaus, fylls i på rad 22i
  const e = S('22h'), f2 = S('22i'), fm = MAL('22h', 5) + LN(5) - 0.1;
  KR.teckning('morot', MOROT_URL, KONTUR.morot, ruta(MOROT_I), () => MOROTKORT.m,
    { in: [e + 0.1, e + 0.5], rit: [e + 0.6, fm], vanta: [fm + 0.15, f2 - 0.1], ut: [f2 + 0.1, f2 + 0.9] }, [f2 + 0.05, MOROT_KLAR], [260, -60]);
  const g = S('22k0'), h2 = S('22k'), hm = g + 4.2;
  KR.teckning('halsduk', HK_URL, KONTUR.halsduk, ruta(HK_I), () => HALSKORT.m,
    { in: [g + 0.1, g + 0.5], rit: [g + 0.6, hm], vanta: [hm + 0.15, h2 - 0.1], ut: [h2 + 0.1, h2 + 0.9] }, [h2 + 0.05, HALS_KLAR], [260, -60]); }   // väntar uppe till vänster, inte på kaninens mage (mitten är nu bandets mitt, 28/11)

// ---- en bildruta ----
// QA 29/11 (visa först): snöfallet börjar 0,9 s före rad 05, medan kameran är kvar vid flingan, och följer med ner: det snöar när Malin säger det
const SNOFALL0 = S('05') - 0.9;
const nivaSnofall = t => { if (t >= SNOFALL0 && t < S('05')) return lerp(0, 45, mjuk((t - SNOFALL0) / 1.5));
  const r = rad(t), n = [0, 45, 105][r.st.snofall], f = RAD[RAD.indexOf(r) - 1], n0 = f ? [0, 45, 105][f.st.snofall] : 0; return lerp(n0, n, mjuk((t - (r.id === '05' ? SNOFALL0 : r.s)) / 1.5)); };
const FAGEL_ORD = [MAL('19b', 32) + ORD.rod, MAL('19b', 33) + ORD.bla, MAL('19b', 34) + ORD.gul];
const FAGEL_PIP = [[S('18') + 0.1, 1], [S('18') + 0.7, 2], [S('18') + 1.4 + LN(30) + 1.8, 0], ...FAGEL_ORD.map((t, i) => [t - (i === 1 ? 0.35 : 0.05), i]),   // den blåa piper före "blå" (pipet dolde ordet)
  ...[0.7, 1.0, 1.3].map((o, i) => [MAL('20', 35) + LN(35) + o, i]), [HEJ.faglar + 0.3, 0], [HEJ.faglar + 0.45, 1], [HEJ.faglar + 0.6, 2]];
const FAGEL_LYFT = [[S('19') + 0.5, 0], [S('19') + 0.65, 1], [S('19') + 0.8, 2], ...FAGEL_ORD.map((t, i) => [t, i]), [HEJ.faglar + 0.25, 0], [HEJ.faglar + 0.4, 1], [HEJ.faglar + 0.55, 2]];
// introt som 062 (Sanna 30/11 "camera zoom and bird flying"): den gula fågeln lyfter och leder kameran upp till himlen, väntar där och flyger ut åt vänster när kritan kommer
const FAGEL_FL = [S('02') + 0.1, S('02') + 2.2, S('03') - 0.5, S('03') + 0.7], FAGEL_HEM = S('04') + 1.0;   // tillbaka på grenen utanför bild
function fagelFlyger(t) { const [a, b, c, d] = FAGEL_FL; if (t < a || t > d) return null;
  const p0 = TRADET.m.localToWorld(tradLokal(sittplats(2, 0))), p1 = FLW.clone().add(v3(0.1, -0.03, 0.14)), p2 = FLW.clone().add(v3(-0.75, 0.16, 0.14)), gung = 0.01 * Math.sin(t * 6);
  if (t < c) { const u = mjuk((t - a) / (b - a)); return p0.lerp(p1, u).add(v3(0.1 * Math.sin(Math.PI * u), gung * u, 0.12 * Math.sin(Math.PI * u))); }
  const u = k01((t - c) / (d - c)); return p1.lerp(p2, u * u).add(v3(0, gung, 0)); }
{ const bollMitt = i => () => BOLLAR[i].m.getWorldPosition(v3()).add(v3(0, BOLLPOS[i][2] * GS / 2, -0.05)), flp = () => FLINGAN.getWorldPosition(v3()).add(v3(0, 0, -0.006)), gubb = () => GUBB.localToWorld(v3(0, 0.15, -0.07));
  sken(MAL('04', 6) + ORD.snoflinga, flp, 0.16, 1.5, true);
  [ORD.stor, ORD.mellan, ORD.liten].forEach((o, i) => sken(MAL('16', 27) + o, bollMitt(i), BOLLPOS[i][2] * 1.15));
  R16.forEach((a, i) => sken(a, bollMitt(i), BOLLPOS[i][2] * 1.05, 0.9));
  FAGLAR.forEach(F => sken(FAGEL_ORD[F.i] - 0.05, () => F.m.getWorldPosition(v3()).add(v3(0, 0.035, -0.003)), 0.095));
  sken(GUBBE_UPP, gubb, 0.25); sken(POP.fin, gubb, 0.25, 1.6); sken(HEJ.gubbe + 0.3, gubb, 0.25); }
async function bildruta(t) {
  FALL.parm(t < STANG ? OPPNA + (t - OPPNA) * 0.9 / 1.5 : t);
  { const [x, y, z] = kaninPos(t); kanin.position.set(x, KANKORT.y + y, z); }   // först: tussen och pannbandet räknar mot kaninen
  for (const k of [...ORDNING, SNOGUBBEN]) {
    stall(k, FALL.e(k, t));
    if (k.vaj !== undefined) k.m.rotation.z = 0.015 * Math.sin(t * 1.1 + k.vaj) * k01((t - k.upp - 0.45) / 0.5);
  }
  liggPlatser();   // fasta kontaktplatser räknade ur riggen, även när en render börjar mitt i filmen
  // tornet fälls som snögubbens (osynliga) kort, studsar på "fin" och "Hej då, snögubben"
  SNOGUBBEN.m.visible = false; GUBB.rotation.x = SNOGUBBEN.m.rotation.x;
  if (SNOGUBBEN.flik) SNOGUBBEN.flik.visible = false;   // QA 29/11: stall() tände kontaktskuggan, en grå oval på snön långt innan snögubben fanns (bollarna har egna skuggor)
  GUBB.scale.setScalar(GS * (1 + 0.04 * Math.max(bump(HEJ.gubbe + 0.3, HEJ.gubbe + 0.9, t, 0.15) * Math.abs(Math.sin((t - HEJ.gubbe) * 10)),
    bump(POP.fin, POP.fin + 0.6, t, 0.15) * Math.abs(Math.sin((t - POP.fin) * 10)))));
  const vinkK = Math.max(bump(LEV.vink[0], LEV.vink[1], t, 0.4), bump(LEV.hejda[0], LEV.hejda[1], t, 0.35));
  GUBB.rotation.z = 0.035 * Math.sin(2 * Math.PI * 0.9 * (t - LEV.vink[0])) * bump(LEV.vink[0], LEV.vink[1], t, 0.5) - 0.03 * bump(LEV.wink[0], LEV.wink[1], t, 0.2);   // gungar lugnt runt foten, lutar sig mot kaninen när den blinkar
  const blunda = i => Math.max(bump(LEV.blink, LEV.blink + 0.2, t, 0.07), t > LEV.blink + 1 && ((t - LEV.blink) % 3.7) < 0.16 && t < STANG ? 1 : 0, i === 1 ? bump(LEV.wink[0], LEV.wink[1], t, 0.12) : 0);
  for (const D of GDEL) { const u = (t - D.pop) / 0.3; D.m.visible = u > 0; if (!D.m.visible) continue;
    if (D.satt) { const q = t - D.pop, s = 1 + 0.14 * Math.exp(-q * 7) * Math.cos(q * 18); D.m.scale.set(D.sx * s, s, 1);   // sätts dit: en liten sättning
      const oi = GDEL.indexOf(D); if (oi < 2) D.m.scale.y *= 1 - 0.85 * blunda(oi);   // ögonen (stenarna) blinkar
      if (D.arm === 1) D.m.rotation.z = D.rz + vinkK * (0.3 + 0.32 * Math.sin(2 * Math.PI * 1.1 * t)); continue; }
    const s = reser(u);   // poppar ut med en liten efterstudsning
    if (D.vira) D.m.scale.set(s, mjuk(u * 1.6), 1); else D.m.scale.set(D.sx * s, s, 1); }
  { const w = bump(TU.a - 0.2, TU.land, t, 0.4), u = k01((t - TU.a + 0.2) / 2.0); GRANAR.forEach((k, i) => k.m.rotation.z = 0.045 * w * Math.sin(t * 5.5 + i));   // vinden i rad 17
    VIND.visible = w > 0.01; VIND.material.opacity = 0.95 * w; VIND.position.set(lerp(-0.85, -0.25, u), SIDA + 0.42, 0.02);
    PULVER.forEach((m, i) => { const q = (t - TU.glid - 0.07 * i) / 1.2; m.visible = q > 0 && q < 1; if (!m.visible) return;
      m.position.set(-0.6 + 0.02 * ((i * 5) % 7 - 3) + 0.05 * q, SIDA + 0.45 - 0.3 * q * q, -0.02); m.scale.setScalar(0.008 + 0.004 * (i % 3)); m.material.opacity = 0.95 * (1 - q * q); }); }
  // snön växer in: kullarna, granarna och trädet uppifrån, marken nerifrån
  const sk = k01((t - SNO[0]) / (SNO[1] - SNO[0])), kort1 = mjuk(k01((sk - 0.25) / 0.75));
  MARK_S.satt(mjuk(k01(sk / 0.7))); KBAK_S.satt(kort1); KFRAM_S.satt(kort1); GRAN_S.satt(kort1); TRAD_S.satt(kort1);
  for (const k of FRAM) { const g = mjuk(k01((sk - 0.35) / 0.65)); k.m.visible = g > 0; k.m.scale.set(k.sp * (0.6 + 0.4 * g), g, 1); }   // drivorna växer upp ur snön
  // snöflingan på himlen
  FLINGAN.visible = t >= FL_KLAR - 0.05; FLINGAN.rotation.y = 0.05 * Math.sin((t - FL_KLAR) * 1.2) * k01((t - FL_KLAR) / 0.8);
  { const q = t - HEJ.flinga - 0.1, e = q > 0 ? q * q / (q + 0.8) : 0;   // singlar ner från himlen på hej då (30/11), gungar, snurrar aldrig
    FLINGAN.position.x = FL.x - 0.16 * mjuk(q / 3) + 0.07 * Math.sin(q * 1.7) * mjuk(q / 0.8); FLINGAN.position.z = FL.upp - Math.min(0.95, 0.17 * e); FLINGAN.rotation.z = 0.28 * Math.sin(q * 1.7) * mjuk(q / 0.8); }
  FLINGAN.scale.setScalar(1 + 0.06 * bump(HEJ.flinga + 0.3, HEJ.flinga + 1.0, t, 0.2));
  for (const k of MOLNEN) k.m.position.x = k.x + 0.05 * Math.sin(t * 0.06 * (1 + 0.3 * k.i) + 2 * k.i);
  // fåglarna: sitter på sina grenar (ovanpå snön), lyfter vingen, piper, studsar
  for (const F of FAGLAR) {
    const p = sittplats(F.i, kort1), lyft = FAGEL_LYFT.filter(([a, i]) => i === F.i).reduce((m, [a]) => Math.max(m, bump(a, a + 0.7, t, 0.15)), 0);
    const pip = FAGEL_PIP.filter(([a, i]) => i === F.i).reduce((m, [a]) => Math.max(m, bump(a, a + 0.3, t, 0.08)), 0);
    const st = FAGEL_ORD[F.i], hopp = Math.max(bump(st, st + 0.45, t, 0.12), 0.6 * bump(HEJ.faglar + 0.25 + 0.15 * F.i, HEJ.faglar + 0.7 + 0.15 * F.i, t, 0.1));
    F.m.position.copy(tradLokal(p)).add(v3(0, -0.006 + 0.025 * hopp, 0));
    { const s = 1 + 0.28 * hopp; F.m.scale.set(F.i === 2 ? -s : s, s, 1); }   // poppar på sitt färgord (30/11)
      // 28/11: den gula speglad, så att de inte alla tittar åt samma håll
    const fl = F.i === 2 ? fagelFlyger(t) : null; if (fl) { F.m.position.copy(TRADET.m.worldToLocal(fl)); F.m.scale.set(-1, 1, 1); F.m.rotation.z = 0.06 * Math.sin(t * 5); } else F.m.rotation.z = 0;
    F.m.traverse(o => { if (o.isMesh) o.castShadow = !fl; });   // ingen hård skugga på himlen
    F.m.visible = !(F.i === 2 && t > FAGEL_FL[3] && t < FAGEL_HEM);
    await ritaFagel(F, { t, flax: fl ? 1 : 0.55 * lyft, oppen: pip, blink: ((t + F.i * 1.1) % 3.4) < 0.12 ? 1 : 0 });
  }
  // snöfallet
  const nf = nivaSnofall(t);
  SNOFALL.forEach((m, i) => { const u = m.userData; m.visible = i < nf; if (!m.visible) return;
    const hojd = 1.1, y = hojd - ((t * u.fart + u.fas * hojd) % hojd);
    m.position.set(u.x + 0.03 * Math.sin(t * 0.9 + u.v), SIDA + 0.01 + y, u.z + 0.02 * Math.sin(t * 0.7 + u.v)); m.scale.setScalar(u.s);
    m.material.opacity = k01((i + 1 - nf) * -1 + 1) * k01(y / 0.05); });
  // pannbandet: ligger (bildsidan upp) där kritan ritar det, reser sig, glider i en båge till huvudet
  // pannbandet: står (som teckningen, kritans regel 3) när fyllningen är klar och studsar lite på popen, glider sedan i en båge till huvudet
  { const K = PBKORT; K.m.visible = t >= PB_KLAR - 0.05 && t < PB_GLID[1]; 
    K.m.rotation.x = 0; K.m.position.set(K.x, K.y - 0.014 * bump(PB_SATS[0], PB_SATS[1] + 0.1, t, 0.15), K.z); K.m.scale.setScalar(PB_STOR * (1 + 0.06 * bump(PB_UPP - 0.05, PB_UPP + 0.3, t, 0.12)));   // gungar ner lite (sats) innan det lyfter
    K.m.rotation.z = 0.05 * Math.sin(Math.PI * 2 * k01((t - PB_SATS[0]) / (PB_SATS[1] - PB_SATS[0]))) * (t < PB_SATS[1]);
    // QA 29/11: lägre båge och kortet krymper i början av flygningen (förut gick den övre kanten ut ur bild)
    if (t >= PB_GLID[0] && t < PB_GLID[1]) { const u = mjuk((t - PB_GLID[0]) / (PB_GLID[1] - PB_GLID[0])), mal = fig2varld([509, 324 - 150]);
      K.m.position.set(lerp(K.x, mal.x, u), lerp(K.y, mal.y, mjuk(Math.min(1, u * 1.25))) + 0.012 * Math.sin(Math.PI * u), lerp(K.z, mal.z + 0.004, u)); K.m.scale.setScalar(lerp(PB_STOR, 1, mjuk(Math.min(1, u * 2)))); }   // in över huvudet: inte framför ansiktet
    K.m.castShadow = false; }   // ingen skugga över ansiktet när det flyger
  // snöbollarna: rullas från kaninens tassar åt vänster, växer och stannar på "snöboll"; studsar på "En, två, tre"
  BOLLAR.forEach((k, i) => { const Q = ROLL[i], [bx, bz, bh] = BOLLPOS[i];
    const u = gaM(Q.a, Q.b, t), x0 = PLATS.bollar[0] - 0.09;
    let x = lerp(x0, bx, u), z = bz, s = lerp(0.25, 1, u);
    if (i === 0 && t < Q.a) { const knuff = mjuk((t - MAL('14', 24)) / 0.7);
      x = lerp(SNO_LIGG.x, x0, knuff); z = lerp(SNO_LIGG.z, bz, knuff); s = lerp(0.12, 0.25, mjuk((t - PROVSNO) / 0.6)); }
    k.m.visible = t >= (i === 0 ? PROVSNO : Q.a);
    k.m.position.set((x - BX) / GS, 0.03 * bump(R16[i], R16[i] + 0.45, t, 0.12) / GS, (z + 0.0005 * i - BZ) / GS);   // i gruppen GUBB (foten i den stora bollens fotpunkt)
    k.m.scale.setScalar(s * (1 + 0.1 * bump(MAL('16', 27) + [ORD.stor, ORD.mellan, ORD.liten][i], MAL('16', 27) + [ORD.stor, ORD.mellan, ORD.liten][i] + 0.5, t, 0.14)) * (1 + 0.012 * Math.sin(t * 9) * (u > 0 && u < 1)));
    BOLLTEX[i].rotation = (x0 - x) / (bh * lerp(0.25, 1, u * 0.5) / 2);   // rullar: rund, vrids moturs när den rullar åt vänster
    // tornet: kaninen tar bollen, bär den (kortet precis bakom tassarna, framför de andra bollarna) och sätter den på bollen under
    const H = STAPEL[i]; if (H && t > H.lyft[0]) { const l = mjuk((t - H.lyft[0]) / (H.lyft[1] - H.lyft[0])), v = k01((t - H.a) / H.d), m = mjuk(v), my = mjuk(Math.min(1, v * 1.5)), land = t - H.a - H.d;
      const hx = kanin.position.x - H.av, hy = H.hojd * l + (v > 0 ? 0 : kanin.position.y - KANKORT.y);
      k.m.position.set((lerp(hx, BX, m) - BX) / GS, lerp(hy / GS, H.y, my) + 0.05 * Math.sin(Math.PI * v), (lerp(lerp(bz, 0.297, l), BZ + 0.002 * i, m) - BZ) / GS);
      if (land > 0) k.m.scale.y *= 1 - 0.08 * Math.sin(Math.PI * k01(land / 0.22)); }
    const sp = RULLSPAR[i]; sp.material.opacity = t >= Q.a ? 0.55 * (1 - mjuk((t - S('22')) / 0.6)) : 0;   // spåren tonas bort när tornet byggs (blev en fyrkant under snögubben)
    const xs = Math.min(x0, x), xe = Math.max(x0, x); sp.scale.set(Math.max(0.001, xe - xs), (0.022 + 0.04 * s) * GS, 1); sp.position.set((xs + xe) / 2, SIDA + 0.0014, bz + 0.008); });
  // snötussen: ligger på granens gren, gungar i vinden, glider av och faller i bild ner på huvudet (Sanna 30/11), faller ner bredvid när kaninen skakar på huvudet
  { const K = TUSSEN, start = v3(-0.6, SIDA + 0.425, -0.1), w = bump(TU.a, TU.glid, t, 0.3); K.m.visible = t >= S('17') && t < STANG;
    const huvud = fig2varld([512, 214]).add(v3(0, -0.008, 0.012)), mark2 = v3(kanin.position.x + 0.16, SIDA + 0.001, kanin.position.z + 0.04);
    if (t < TU.land) { const u = k01((t - TU.glid) / (TU.land - TU.glid)); K.m.position.set(lerp(start.x, huvud.x, mjuk(u / 0.5)), lerp(start.y, huvud.y, u * u), lerp(start.z, huvud.z, mjuk(u / 0.35))); K.m.rotation.z = -0.12 * Math.sin((t - TU.a) * 9) * w - 0.2 * Math.sin(Math.PI * u); }
    else if (t < TU.skak + 0.3) { K.m.position.copy(huvud); K.m.rotation.z = t > TU.skak ? 0.25 * Math.sin((t - TU.skak) * 18) : 0; }
    else { const u = k01((t - TU.skak - 0.3) / 0.5); K.m.position.set(lerp(huvud.x, mark2.x, mjuk(u / 0.45)), lerp(huvud.y, mark2.y, u * u), lerp(huvud.z, mark2.z, u)); K.m.rotation.z = -0.8 * u; }   // först åt sidan, sedan ner
    K.m.scale.setScalar(1 - 0.4 * mjuk((t - TU.ner - 0.5) / 1.5)); }
  // fotspåren syns från nedsättningen, kvar till slutet
  SPAR.forEach(m => m.material.opacity = mjuk((t - m.userData.t) / 0.12) * (1 - mjuk((t - m.userData.bort) / (m.userData.bort === STANG ? 0.25 : 2))) * (1 - mjuk((t - STANG) / 0.25)));
  // andedräkten vid nosen och snöpuffar vid fötterna
  ANDE.forEach((m, j) => { const t0 = ANDAS[0] + 0.2 * j, pu = ((t - t0) % 2.2) / 1.2; m.visible = t > t0 && t < ANDAS[1] && pu < 1; if (!m.visible) return;   // ett andetag var 2,2 s: tre små moln
    const n = fig2varld([555, 492]); m.position.set(n.x + 0.12 * Math.sqrt(pu) + 0.004 * j, n.y + 0.03 * pu + 0.004 * j, n.z + 0.006);   // från munnen, ut förbi kinden och kroppens kant, i kortets skärpeplan
    m.scale.setScalar(0.008 + 0.024 * pu); m.material.opacity = 0.8 * mjuk(pu / 0.1) * (1 - mjuk((pu - 0.45) / 0.55)); });
  const PUFFAR = [...SKUTT.map(s => s + 0.4), ...ROLL.map(q => q.b), ...STAPEL.slice(1).map(H => H.a + H.d)];   // + snöpuffar där tornets bollar landar
  FOTPUFF.forEach((m, i) => { const a = PUFFAR[i], u = (t - a) / 0.6; m.visible = a != null && u > 0 && u < 1; if (!m.visible) return;
    const p = i < 2 ? v3(kanin.position.x + (i ? 0.05 : -0.05), SIDA + 0.012, kanin.position.z + 0.02) : i < 5 ? v3(BOLLPOS[i - 2][0] + 0.06, SIDA + 0.012, BOLLPOS[i - 2][1] + 0.02)
      : v3(BOLLPOS[0][0] + 0.05, SIDA + STAPEL[i - 4].y * GS + 0.01, BOLLPOS[0][1] + 0.03);
    m.position.copy(p).add(v3(0, 0.02 * u, 0)); m.scale.setScalar(0.6 + 1.6 * u); m.material.opacity = 0.8 * (1 - u); });
  TRADET.m.updateMatrixWorld(true);
  vik(KANKORT, FALL.e(KANKORT, t)); kanin.visible = t >= KANIN_UPP;
  liggPlatser();   // första gången: riggen ritas i upplockningarnas läge, före bildrutans egen kanin
  await ritaKanin(t);
  sakerna(t);
  DOF.fokus(KAM.aktiv(t));
  scen.updateMatrixWorld(true);
  // kritan och glimtarna i #ov
  let ov = KR.rita(t) + siffror(t);
  for (const K of SKEN) { const u = (t - K.t0) / K.d; K.m.visible = u > 0 && u < 1; if (!K.m.visible) continue;
    K.m.position.copy(K.p()); K.m.scale.setScalar(2 * K.r * (K.lugn ? 1 : 0.7 + 0.3 * reser(u * 3))); K.m.material.opacity = (K.lugn ? 0.38 : 0.85) * Math.min(1, u / 0.15) * (1 - mjuk((u - 0.55) / 0.45)); K.m.material.rotation = 0.15 * u; }
  $('ov').innerHTML = ov;
  DOF.komp.render();
}

// ---- kameran: vyerna ur storyboarden, en svag glidning i varje ----
satt(PARM[1]); scen.updateMatrixWorld(true);
const FLW = FLINGAN.getWorldPosition(v3());
const VY = {
  in: () => [v3(-0.1, 1.25, 2.4), v3(0, 0.32, -0.2), 32],
  himmel: () => [v3(0, 0.62, 1.12), v3(0, 0.62, -0.6), 34],   // närmare: bokens kanter och skrivbordet utanför bild
  flinga: () => [FLW.clone().add(v3(0.04, -0.12, 0.95)), FLW.clone(), 28],
  'flinga-hej': () => [FLW.clone().add(v3(0.06, -0.3, 1.5)), FLW.clone().add(v3(0, -0.15, 0)), 32],
  bred: () => [v3(0.03, 0.54, 1.39), v3(0.03, 0.33, -0.2), 31.5],   // 28/11 lite längre ut ("zoom out a bit"), bokens kanter fortfarande utanför bild
  halv: g => [g.clone().add(v3(0.06, 0.26, 0.78)), g.clone().add(v3(0, 0.16, 0)), 30],
  nara: g => [g.clone().add(v3(0.03, 0.3, 0.62)), g.clone().add(v3(0, 0.245, 0)), 28],   // öronspetsarna (snön, frosten, ploppet) med även efter pushen
  pannband: () => [v3(-0.05, 0.8, 1.15), v3(-0.07, 0.15, 0.27), 30],   // högre och längre bak: hela öronen med, teckningen på snön syns uppifrån
  bollar: () => [v3(-0.04, 0.48, 1.3), v3(-0.07, 0.17, 0.22), 32],   // QA 29/11: med snögubben 0,14 åt höger     // bollarna och hela kaninen
  trad: () => [v3(0.36, 0.6, 1.0), v3(0.28, 0.48, -0.1), 27],   // vriden lite åt vänster: himmelskortets högerkant och pärmen utanför bild, också efter pushen
  tradnara: () => [v3(0.4, 0.6, 0.82), v3(0.3, 0.52, -0.16), 30],   // vriden lite åt vänster: himmelskortets högerkant utanför bild, också efter pushen
  tradkanin: () => [v3(0.2, 0.52, 1.15), v3(0.24, 0.42, 0.0), 27],   // QA 29/11: lite åt vänster, himmelskortets högra kant utanför bild   // rad 20: kaninen (halvbild) och alla tre fåglarna
  tradhej: () => [v3(0.44, 0.66, 0.85), v3(0.32, 0.57, -0.16), 30],   // 24c: lite högre, kaninens öra vid bollarna kommer inte med; vriden åt vänster så att himmelskortets kant är utanför bild
  promenad: () => [v3(-0.34, 0.6, 1.55), v3(-0.34, 0.23, 0.22), 23],   // hela gången runt bollarna syns (30/11)
  gran: () => [v3(-0.3, 0.54, 1.2), v3(-0.38, 0.335, -0.05), 20.5],   // rad 17: kaninen och granen med grenen snön ligger på
  gubbe: () => [v3(-0.28, 0.5, 1.2), v3(-0.31, 0.24, 0.17), 28],   // hela snögubben, kaninens arm utanför
  gubbnara: () => [v3(-0.19, SIDA + 0.36, 1.02), v3(-0.21, SIDA + 0.22, 0.22), 28],   // 28/11: snögubben och kaninen bredvid (som går fram till den)
  gubbkanin: () => [v3(-0.19, 0.47, 1.22), v3(-0.21, 0.18, 0.22), 30],
  stenar: () => [v3(0.32, 0.58, 1.6), v3(0.29, 0.17, 0.28), 22],   // QA 29/11: kaninen vid stenarna på drivan (snögubben står nu längre in, utanför bild till vänster)         // 22c: kaninen vid snögubben och stenarna till höger
  pinnar: () => [v3(-0.4, 0.605, 1.6), v3(-0.4, 0.255, 0.25), 20],   // 30/11 (3:56) 0,055 högre upp: snögubbens huvud skars av   // QA 29/11: rakt mot snögubben och gubbe-v (förut snett åt vänster: skrivbordet bakom granarna)   // 28/11: lite åt höger, så att skrivbordet bakom granarna är utanför bild          // 22e–22f: snögubben, granarna och båda sidorna
  halsduk: () => [v3(-0.06, SIDA + 0.52, 1.1), v3(-0.1, SIDA + 0.325, 0.3), 30],   // 22k0: hela halsduken över huvudena
  morot: () => [v3(-0.04, SIDA + 0.5, 1.0), v3(-0.08, SIDA + 0.28, 0.3), 29],   // 22h–22i: moroten i luften över huvudena
  gubbansikte: () => [v3(-0.11, SIDA + 0.47, 0.95), v3(-0.14, SIDA + 0.27, 0.25), 27],  // zoom: snögubbens och kaninens ansikten   // 22g: snögubben och kaninen i mitten   // 22b–22f: huvudet och den mellersta bollen nära (delarna poppar)
  hejda: () => [v3(0.08, 0.42, 1.2), v3(-0.06, 0.27, 0.0), 30],   // QA 29/11: fast vy (förut räknad ur g, som flyttade med platsen): kaninen och snögubben, skrivbordet utanför bild
  slut: () => [v3(-0.2, 2.1, 3.5), v3(0, 0.12, -0.1), 32],   // ute vid skrivbordet: hela den stängda boken i mitten (även efter pushen)
};
// fovGlid (QA 29/11): en glidning går över till nästa vys egen fov. Utan den behöll vyerna förra vyns fov (pinnar och stenar fick gubbnaras 28
// i stället för sina egna, och tittade då ut över sidans kant)
const KAM = kamera(cam, VY, { blur: n => /nara|flinga$/.test(n) ? 0.008 : /halv|pannband|bollar|gubbe|tradnara/.test(n) ? 0.006 : 0.003, fovGlid: true }), { vy, glid } = KAM;
// QA 29/11 (Kameran): åkningar i stället för klipp mellan närliggande vyer: in mot flingan på "Men var är snön?" (03, börjar i rad 02),
// ner från flingan till landskapet med snön (05), in mot kaninen som går in (06), ut med pannbandet (11), in mot öronen (12),
// med kaninen till bollarna (15, börjar i rad 14), in mot fåglarna (19b) och ut till kaninen som skuttar fram (20)
const GLID = { '17': [0, 1.1], '05': [0, 2.5], '06': [0, 2.3], '11': [0, 0.9], '12': [0, 1.2], '15': [-1.45, 1.4], '19b': [0, 1.2], '20': [0, 1.4],
  '06c': [0.15, 2.45], '10': [0, 1.1], '18': [0, 1.4], '19': [0, 1.3], '22b': [0.1, 1.8], '22c': [0.2, 1.4], '22d': [0.3, GA_TILL - 0.3], '22e': [0.3, 1.6],
  '22g': [0, 1.0], '22h': [0, 1.0], '22k0': [0, 1.0], '22k': [1.7, 1.2], '22j': [0.2, 1.2], '22l': [0, 1.2], '22m': [0, 1.0], '23': [0.1, 1.3], '23b': [0, 1.2] };
// zoom (Sanna 28/11 "some zoom effects"): en lugn glidning in mot ansiktet på några reaktioner, aldrig ett snabbt hopp
const ZOOM = { '06b': [SVAR('06b', 10) - S('06b') - 0.3, 1.6, 'nara'], '22d': [FLYG.oga[1][1] - S('22d') + 0.3, 1.8, 'gubbansikte'] };   // in mot himlen; följer kaninen när den går; från kaninen vid granen till trädet
let forra = '';
for (const r of RAD) {
  const namn = r.st.vy === 'logga' ? 'bord' : r.st.vy, pl = PLATS[r.st.plats] || PLATS.mitt, g = v3(pl[0], SIDA, pl[1]), key = namn + (KAM.VY[namn].length ? r.st.plats : '');
  if (r.id === '01a') { KAM.oppning(r.s, S('01b') + 0.8, 'bred'); glid(S('02') - 0.1, 2.6, 'flinga', g); forra = 'flinga'; continue; }   // som 062 (30/11)
  if (r.id === '01b' || r.id === '02') continue;
  if (r.id === '16b') { glid(S('17') - 4.3, 1.6, 'promenad', g); forra = 'promenad'; continue; }
  if (r.id === '26') { KAM.slutet(r.s, insida); continue; }   // ut ur boken, pärmen slår igen, kameran åker upp mot medaljongen, kritirisen sluter sig (Sanna 28/11)
  if (r.id === '24c') { vy(r.s, 'tradhej', g); forra = 'tradhej'; continue; }   // närbild: kaninen vid bollarna kommer inte med i bild
  if (key === forra) continue; forra = key;
  if (GLID[r.id]) glid(r.s + GLID[r.id][0], GLID[r.id][1], namn, g); else vy(r.s, namn, g);
  if (ZOOM[r.id]) { const [o, d, n] = ZOOM[r.id]; glid(r.s + o, d, n, g); forra = n + (KAM.VY[n].length ? r.st.plats : ''); }
}
const plan = KAM.plan(DURATION);

// ---- ljudet: Malin, kaninen och effekterna ur raderna, kritans ritljud som slinga, vinterljudet lågt under allt ----
// kaninens ljud: varje fil får sin egen volym så att den ligger 3 dB under Malin (största momentana ljudstyrkan, ebur128 M, mätt 2026-11-28;
// Malins repliker: median −14,4 LUFS × 2,5 = −6,4). Förut 2,0 på alla: de starkaste låg 9 dB över henne.
const KANIN_M = { 'gullig-2': -11.6, 'gullig-3': -12.6, 'gullig-5': -14.7, 'gullig-7': -11.0, 'hej-4': -9.0, 'hejda-2': -10.0, 'hejda-3': -9.7, 'ny-brr-1': -15.6, 'ny-fniss-1': -14.7, 'ny-fniss-2': -13.4, 'ny-fortjust-1': -12.0, 'ny-fortjust-2': -11.0, 'ny-fragande-1': -9.5, 'ny-fragande-2': -10.2, 'ny-hej-2': -11.6, 'ny-ja-1': -8.6, 'ny-jippi-1': -9.8, 'ny-jippi-2': -10.6, 'ny-mmm-1': -7.4, 'tack-1': -14.6 };
const kaninVol = f => { const m = KANIN_M[f.match(/kanin-([\w-]+?)(\.m4a)?$/)[1]]; return m == null ? 1.2 : Math.min(3, 10 ** ((-6.4 - 3 - m) / 20)); };
const VOL = f => /kanin-/.test(f) ? kaninVol(f) : /(glitter|tindra|glimt)/.test(f) ? 0.85 : /prassel/.test(f) ? 0.9 : /(pop|swoosh|landa-mjuk)/.test(f) ? 0.7 : 1.0;
const STEGLJUD = STEGTID.filter(x => !(x > S('06c') && x < S('07'))).map((x, i) => ({ t: x, fil: 'assets/ljud/effekter/knarr-sno/knarr-sno-' + (1 + i % 4) + '.m4a', vol: 0.5 }));   // ett knarr per steg (06c har sina på Malins "Knarr, knarr")
// mattans fåglar (Skog 1, Sanna 30/11): tysta från 4,5 s före gissningen "Vem är det som piper?" (18) tills alla tre fåglarna visats (20), så att de inte avslöjar svaret
const MATTKVITTER = { fil: 'assets/ljud/effekter/skog-lugn/skog-lugn-1-faglar.m4a', vol: MATTA[1], loop: true }, TYST = S('18') - 4.5, TILLBAKA = S('20');
const MATTFAGLAR = [{ ...MATTKVITTER, t: 0, langd: TYST, fadeIn: 1, fade: 3 }, { ...MATTKVITTER, t: TILLBAKA, langd: DURATION - TILLBAKA, fadeIn: 3, fade: 2 }];
starta(RD, plan, bildruta, { rost: 'vintern-i-boken', vol: VOL, matta: MATTA, RIT: KR.RIT, extra: [...STEGLJUD, ...MATTFAGLAR] });
