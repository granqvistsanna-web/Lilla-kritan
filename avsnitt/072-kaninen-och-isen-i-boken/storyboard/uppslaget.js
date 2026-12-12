// 072 Kaninen och isen i boken: uppslaget, byggt en gång. Storyboarden (scen.js) och scenen (../scener/boken/boken.js) läser samma bok,
// kort, koordinater och vyer här. Vinteruppslaget från 064/066 (snö på kullarna, frostad himmel, solen, det kala trädet)
// med 062:s damm i mitten, frusen: ljusblå is med glans och upphöjd kant, ritad i kod. Snödrivan vid dammens högra kant i två halvor.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, ruta, bredare, mark, kortmotor, mat, PARM } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { kulleSno, frost, granSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

export const P = '/produktion/three-rum/popupbok/bilder/', RQ = '/assets/rekvisita/';
export const BOK = 1.7;   // som 066
// Skridskorna är paret ur kaninens fötter: skridsko-l och -r i riggens 1024-ruta, lagda på varandra (teckningen blir bilden).
export const SKRIDSKOR = RQ + 'skridskor/cut/skridsko-';   // kritans teckning (urklipp + -kontur.json). Kälken ströks (Sanna 2026-12-04)
export const FH = 0.34;   // kaninens höjd i världen, som 066
// Dammen: mitt, halva bredden och djupet (isen innanför den vita kanten är ca 4 % mindre)
export const DAMM = { x: -0.05, z: 0.10, rx: 0.90, rz: 0.42 };
// Kaninens platser [x, z]. Dammen går x −0,95…0,85, z −0,32…0,52. Drivan står precis utanför högra kanten.
// Putsning 2 (2026-12-05): kaninen halkar vid dammens vänstra ände, glider fort runt bortre kanten in i drivan, kliver ut vid högra änden
// och glider sakta längs främre kanten. Fågeln landar till höger om kaninen (vänd mot den) och glider efter den åt vänster.
export const PLATS = {
  start: [-1.32, 0.44], kant: [-1.02, 0.38], is: [-0.75, 0.12], fart1: [-0.40, -0.13], fart2: [0.45, -0.10],
  drivan: [0.99, 0.15], framdriva: [0.88, 0.32], is24b: [0.65, 0.12], stopp1: [0.30, 0.38], stopp2: [-0.66, 0.27], stopp3: [-0.68, -0.01],
};
// Ankungen är vänd åt höger och speglas aldrig, så den glider bara åt höger (längs bortre kanten). Kaninen vänder sig med riggens
// riktningspose. Kaninens tre glidturer (fram, vänstra änden, bortre kanten) och den första mot drivan blir tillsammans ringen. Ankungen gömmer sig bakom den lilla drivan vid dammens vänstra bakkant.
export const ANKPLATS = { gomd: [1.30, -0.26], is: [0.62, 0.17], vid2: [0.62, 0.17], vid2b: [-0.29, 0.40], vid3: [-0.36, 0.06] };
export const SKRPOS = [-1.08, 0.28], SKRH = 0.075;            // skridskorna ritas på snön till vänster om kaninen
export const ANKH = 0.15, ANKSKRPOS = [0.49, 0.25], ANKSKRH = 0.034;   // lika stora som skridskorna på fågelns fötter (teckningen som bilden)
export const DRIVA = { x: 1.00, z: 0.12, h: 0.22 };            // bakre halvan; den främre står 0,09 närmare
export const DRIVA2 = { x: -1.10, z: -0.10, h: 0.17 };         // den lilla drivan där ankungen gömmer sig

// Isen: kritark i en oval med vit kritkant, ljusblå is och några vita glansstreck (glansranden som glider läggs på i scenen).
function isen() {
  const W = 2048, H = Math.round(W * DAMM.rz / DAMM.rx), c = duk(W, H), x = c.getContext('2d');
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.ellipse(W / 2, H / 2, W / 2 - 4, H / 2 - 4, 0, 0, 7); x.fill();
  const g = duk(W, H); kritYta(g.getContext('2d'), W, H, '#BFDDF0', '#DDF0FA', '#A3C9E4', 1.2);
  x.save(); x.beginPath(); x.ellipse(W / 2, H / 2, W / 2 - 46, H / 2 - 46, 0, 0, 7); x.clip(); x.drawImage(g, 0, 0);
  const k = x.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, W / 2); k.addColorStop(0, 'rgba(255,255,255,0)'); k.addColorStop(1, 'rgba(120,165,205,0.35)');
  x.fillStyle = k; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,0.75)'; x.lineCap = 'round';
  for (const [x0, y0, l, w] of [[0.22, 0.30, 0.16, 26], [0.27, 0.36, 0.08, 14], [0.62, 0.62, 0.14, 22], [0.68, 0.70, 0.07, 12], [0.45, 0.22, 0.06, 10]]) {
    x.lineWidth = w; x.beginPath(); x.moveTo(x0 * W, y0 * H); x.lineTo((x0 + l) * W, (y0 - l * 0.9) * H); x.stroke();
  }
  x.restore(); return c;
}

export async function byggUppslaget(scen) {
  const [SKR_I, himmel, moln1, moln2, bakI, framI, solI, ekI, drivaI, stenI] = await Promise.all([
    SKRIDSKOR + 'l.png', P + 'himmel.png', P + 'moln-stor.png', P + 'moln-liten.png', P + 'kulle-bak.png', P + 'kulle-fram.png', P + 'sol-bok.png',
    P + 'ek-kal.png', '/assets/bakgrunder/julskogen-saker/snodriva.png', '/assets/bakgrunder/skogen-gron-saker/sten.png'].map(bild));
  const [granI, buskarI, stockI, barI] = await Promise.all(['/assets/bakgrunder/skogen-gron-saker/gran.png', '/assets/bakgrunder/julskogen-saker/snobuskar.png',
    '/assets/bakgrunder/skogen-gron-saker/stock.png', '/assets/bakgrunder/skogen-gron-saker/barbuske.png'].map(bild));
  skrivbord(scen);
  const SKR_R = await bild(SKRIDSKOR + 'r.png'), skrC = duk(1024, 1024); skrC.getContext('2d').drawImage(SKR_I, 0, 0); skrC.getContext('2d').drawImage(SKR_R, 0, 0);
  const SKR_PAR = trim(skrC);
  const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: SKR_PAR, doodles: true, oppna: PARM, storlek: BOK });
  const motor = kortmotor(scen, insida, { kskugga: ['40,50,70', 0.36, 0.14], mjuk: true }), { kort, platt, pa } = motor;
  // himlen, molnen och solen som 066
  const snoKulle = i => { const c = kulleSno(i, 1), x = c.getContext('2d'); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); return tex(trim(c)); };
  const BAK = [kort(bredare(snoKulle(bakI), 6.2), 0.66, 0, -0.62), kort(bredare(snoKulle(framI), 8.2), 0.49, 0.05, -0.49)];
  BAK.forEach(k => { k.m.receiveShadow = false; });
  const sky = frost(himmel), sx = sky.getContext('2d'); sx.globalCompositeOperation = 'source-atop'; sx.globalAlpha = 0.35; sx.fillStyle = '#F2F6FA'; sx.fillRect(0, 0, sky.width, sky.height);
  pa(bredare(tex(trim(sky)), 1.8), 2.40, 0, 1.21, 0.004, 4.6);
  const MOLNEN = [[moln1, 0.20, -0.62, 0.92], [moln2, 0.15, 0.72, 0.92]].map(([i, h, x, y], n) => ({ m: pa(tex(trim(i)), h, x, y, 0.016 + n * 0.008), x, i: n }));
  const sunC = duk(solI.width, solI.height), su = sunC.getContext('2d'); su.drawImage(solI, 0, 0);
  su.fillStyle = '#563923'; for (const x of [420, 604]) { su.beginPath(); su.ellipse(x, 462, 15, 21, 0, 0, 7); su.fill(); su.fillStyle = '#fff'; su.beginPath(); su.arc(x - 4, 456, 5, 0, 7); su.fill(); su.fillStyle = '#563923'; }
  su.strokeStyle = '#754B24'; su.lineWidth = 10; su.lineCap = 'round'; su.beginPath(); su.arc(512, 498, 45, 0.15 * Math.PI, 0.85 * Math.PI); su.stroke();
  const SOLEN = pa(tex(trim(sunC)), 0.24, 0.06, 0.82, 0.012);
  // marken: snö, blåaktigt benvit så att de vita kanterna syns
  platt(tex(mark('#F2F6FB', '#FFFFFF', '#D6E2EF')), 3.9, 0, 0.03, 2.26, SIDA + 0.0004);
  // träden: det kala trädet med snö till höger bak, den kala eken till vänster bak (två olika bilder), en snöig sten vid eken
  const TRAD = kort(tex(kaltTrad({ sno: 1 })), 0.74, 1.30, -0.26); TRAD.m.receiveShadow = false;
  const EK = kort(tex(trim(frost(ekI))), 0.62, -1.38, -0.30); EK.m.receiveShadow = false;
  const snowStone = duk(stenI.width, stenI.height), st = snowStone.getContext('2d'); st.drawImage(stenI, 0, 0); st.globalCompositeOperation = 'source-atop';
  st.fillStyle = '#F0F6FC'; st.beginPath(); st.ellipse(stenI.width * 0.5, stenI.height * 0.15, stenI.width * 0.4, stenI.height * 0.22, -0.05, 0, 7); st.fill();
  const STEN = kort(tex(trim(snowStone)), 0.12, -1.40, 0.10);
  // granarna bakom dammen, gröna med lite snö som 064 (Sanna 2026-12-05: "maybe a green pine in bg")
  const GRAN_T = tex(trim(granSno(granI, 1, 0.48)));
  const GRANAR = [[-0.66, -0.47, 0.58], [0.62, -0.40, 0.42]].map(([x, z, h]) => { const k = kort(GRAN_T, h, x, z); k.m.receiveShadow = false; return k; });
  // fler saker (Sanna 2026-12-05 "add a bit more assets"): snöbuskar längst ut till höger och vänster, en snöig stock bakom dammen,
  // en frostad bärbuske vid eken och en sten till vid trädet. Utanför dammen och kamerornas väg till kaninen.
  const SNOSTEN2 = kort(tex(trim(snowStone)), 0.09, 1.52, 0.02);
  // putsning 2: stocken bakom dammen borttagen, den syntes som ett mörkt streck vid horisonten i de låga bilderna
  const SAKER = [kort(tex(trim(buskarI)), 0.15, 1.42, 0.48), kort(tex(trim(buskarI)), 0.12, -1.55, -0.02),
    kort(tex(trim(frost(barI))), 0.17, -1.12, -0.42), SNOSTEN2];
  SAKER.forEach(k => { k.m.receiveShadow = false; });
  // dammen, frusen: isen platt på sidan och en upphöjd kant som 062 (vit ovansida ur isens egen bild, blågrå sida)
  const isC = isen(), IS_T = tex(isC);
  const ISEN = platt(IS_T, 2 * DAMM.rx, DAMM.x, DAMM.z, 2 * DAMM.rz);
  { const { rx, rz } = DAMM, kx = rx * 0.955, kz = rz * 0.9, H = 0.008;
    const yta = new THREE.Shape(); yta.absellipse(0, 0, rx, rz, 0, Math.PI * 2);
    const hal = new THREE.Path(); hal.absellipse(0, 0, kx, kz, 0, Math.PI * 2, true); yta.holes.push(hal);
    const geo = new THREE.ExtrudeGeometry(yta, { depth: H, curveSegments: 96, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2 });
    const vit = duk(isC.width, isC.height), vx = vit.getContext('2d'); vx.fillStyle = '#FFFFFF'; vx.fillRect(0, 0, vit.width, vit.height); vx.drawImage(isC, 0, 0);   // putsning 2: den svarta linjen längs kanten var bildens genomskinliga ytterkant
    const map = tex(vit); map.repeat.set(1 / (2 * rx), 1 / (2 * rz)); map.offset.set(0.5, 0.5); map.needsUpdate = true;
    const kant = new THREE.Mesh(geo, [mat(map), mat(null, { color: '#C9D6E4', emissive: '#A9BCD0' })]);   // sidan ljust blågrå även i skugga (putsning 2: en svart linje längs kanten)
    kant.rotation.x = -Math.PI / 2; kant.position.set(DAMM.x, SIDA + 0.0005, DAMM.z); kant.castShadow = kant.receiveShadow = true; scen.add(kant); }
  // snödrivan i två halvor: kaninen glider in mellan dem. Den främre är drivans nedre 55 %, så att öronspetsarna syns över den
  // Överkanten på den främre är rundade snökuddar med samma vita kant och grå kritlinje som drivan (Sanna 2026-12-12 "polish inside snow": förut ett rakt snitt)
  const DRIVA_T = tex(trim(drivaI)), dc = trim(drivaI), fram = duk(dc.width, Math.round(dc.height * 0.62));
  { const x = fram.getContext('2d'), W = fram.width, H = fram.height, y0 = dc.height - H;
    const dal = [[-0.02, 0.62], [0.16, 0.30], [0.36, 0.16], [0.60, 0.15], [0.80, 0.22], [0.93, 0.52], [1.02, 0.80]];   // dalarna mellan kuddarna (andel av W, H)
    const topp = dy => { x.beginPath(); x.moveTo(dal[0][0] * W, dal[0][1] * H + dy); for (let i = 1; i < dal.length; i++) { const [ax, ay] = dal[i - 1], [bx, by] = dal[i];
      x.quadraticCurveTo((ax + bx) / 2 * W, (Math.min(ay, by) + Math.abs(ay - by) * 0.25 - 0.20) * H + dy, bx * W, by * H + dy); } };
    x.save(); topp(0); x.lineTo(1.1 * W, H); x.lineTo(-0.1 * W, H); x.closePath(); x.clip(); x.drawImage(dc, 0, -y0); x.restore();
    x.globalCompositeOperation = 'source-atop'; x.lineJoin = 'round';
    x.strokeStyle = '#FFFFFF'; x.lineWidth = 0.036 * W; topp(0); x.stroke();
    x.strokeStyle = 'rgba(178,182,194,0.75)'; x.lineWidth = 0.0055 * W; topp(0.020 * W); x.stroke(); }
  const DRIVA_LITEN = kort(DRIVA_T, DRIVA2.h, DRIVA2.x, DRIVA2.z);
  const DRIVA_BAK = kort(DRIVA_T, DRIVA.h, DRIVA.x, DRIVA.z - 0.10), DRIVA_FRAM = kort(tex(fram), DRIVA.h * 0.62, DRIVA.x - 0.04, DRIVA.z + 0.09);   // bakre halvan bakom kaninens väg in (förut gick kaninen genom den)
  // kritans saker: korten ligger nedfällda tills teckningen är klar
  const SKRKORT = kort(tex(SKR_PAR), SKRH, ...SKRPOS), ANKSKRKORT = kort(tex(SKR_PAR), ANKSKRH, ...ANKSKRPOS);

  // ---- vyerna: [kamerans plats, målet, fov]. g = figurens fotpunkt (v3). bord och slut finns i modulen ----
  const halv = (g, dy = 0.15) => [g.clone().add(v3(0.06, dy + 0.15, 0.95)), g.clone().add(v3(0, dy, 0)), 30];
  const p3 = ([x, z], y = 0) => v3(x, SIDA + y, z);
  const VY = {
    in: () => [v3(0.03, 0.95, 2.36), v3(0, 0.36, -0.1), 34],
    damm: () => [v3(-0.05, 0.78, 1.85), v3(-0.05, 0.08, 0.10), 32],
    uppslag: () => [v3(0.0, 0.92, 2.30), v3(0.0, 0.30, -0.10), 34],
    halv, hejda: g => halv(g, 0.16),
    // helbild (format/bildutsnitt.md): kroppen ca 40 % av bildhöjden, fötterna ca 84 % ner (putsning 2)
    hel: g => [g.clone().add(v3(0.04, 0.34, 1.10)), g.clone().add(v3(0, 0.21, 0)), 30],
    nara: g => [g.clone().add(v3(0.04, 0.257, 0.62)), g.clone().add(v3(0, 0.157, 0)), 30],   // ögonen ca 36 % ner (putsning 2)
    skr: () => { const g = p3([(SKRPOS[0] + PLATS.is[0]) / 2, (SKRPOS[1] + PLATS.is[1]) / 2]); return [g.clone().add(v3(0.02, 0.30, 0.95)), g.clone().add(v3(0, 0.12, 0)), 30]; },
    drivan: () => [v3(0.80, 0.50, 1.40), v3(0.80, 0.16, 0.20), 30],
    is: () => [v3(-0.10, 0.82, 2.10), v3(-0.10, 0.10, 0.08), 32],
    anka: () => { const g = p3([(ANKPLATS.is[0] + ANKSKRPOS[0]) / 2, (ANKPLATS.is[1] + ANKSKRPOS[1]) / 2]); return [g.clone().add(v3(0.0, 0.24, 0.80)), g.clone().add(v3(0, 0.09, 0)), 30]; },
    ring: () => [v3(-0.05, 1.45, 1.30), v3(-0.05, 0.05, 0.06), 34],
    ankhej: () => { const g = p3(ANKPLATS.vid3); return [g.clone().add(v3(0.0, 0.22, 0.75)), g.clone().add(v3(0, 0.08, 0)), 30]; },
  };
  return { ...motor, insida, satt, BAK, MOLNEN, SOLEN, TRAD, EK, STEN, GRANAR, SAKER, ISEN, DRIVA_BAK, DRIVA_FRAM, DRIVA_LITEN, SKRKORT, ANKSKRKORT, VY, SKR_PAR };
}
