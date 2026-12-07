// 075 granskning: de sex uppslagen i den riktiga boken, korten ur layout.json, flyttbara. Se index.html.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { duk, tex, trim, skrivbord, skapaBok, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, lad, bredare, mark, kortmotor, scenen, ljuset, PARM } from '/produktion/three-rum/popupbok/uppslag.js';
import { P, RQ, BOK, MW, MD, vagen, DJURPOS, GOMD, fotSank } from '../storyboard/uppslaget.js';

const NY = './flow/';   // nya Flow-bilder (7/12); saknas en används reserven
const BILDER = {
  lada: RQ + 'ladugard/cut/ladugard.png', staket: P + 'staket.png', grind: P + 'grind.png', hostack: P + 'hostack.png', trag: P + 'trag.png',
  tragho: [NY + 'tragho.png', P + 'trag.png'], faltkullar: P + 'faltkullar.png', faltlang: P + 'faltkullar-lang.png', skruttligg: [NY + 'skruttligg.png', RQ + 'appelskrutt/cut/appelskrutt.png'],
  honshus: P + 'honshus.png', lerpol: P + 'lerpol.png', halmbal: P + 'halmbal.png', kanna: P + 'mjolkkanna.png', solrosor: P + 'solrosor.png',
  svamp: P + 'svamp.png', svampklase: P + 'svampklase.png', trad1: P + 'trad-var-1.png', trad2: P + 'trad-var-2.png', trad3: P + 'trad-var-3.png', appeltrad: P + 'trad-var-1.png',
  buske: RQ + 'blabarsbuske/cut/blabarsbuske.png', hink: RQ + 'hink-bla/cut/hink-bla.png', hinkgul: RQ + 'hink-gul/cut/hink-gul.png', stubbe: RQ + 'stubbe/cut/stubbe.png',
  bo: RQ + 'fagelbo/cut/fagelbo-fram.png', skrutt: RQ + 'appelskrutt/cut/appelskrutt.png', applet: RQ + 'applet-rott/cut/applet-rott-v3.png', hotuss: RQ + 'hotuss/cut/hotuss.png',
  traktor: RQ + 'traktor-gron-v2/cut/traktor-gron-v2.png', kratta: RQ + 'kratta/cut/kratta.png', vattenkanna: RQ + 'vattenkanna/cut/vattenkanna.png', korg: P + 'korg-agg.png',
  stege: RQ + 'stege/cut/stege.png', spade: RQ + 'spade/cut/spade.png', blommor: P + 'blommor.png', smultron: P + 'smultronplanta.png',
  karra: RQ + 'skottkarra/cut/skottkarra.png', kyckling: RQ + 'kyckling-tre/cut/kyckling-tre.png', leo: '/assets/karaktarer/leoparden-lova/klader/lova-klader.png',
};
const DJURN = ['ko', 'gris', 'lamm', 'hona'], FIGURER = [...DJURN, 'leo', 'karra', 'kyckling'];
const NAMN = { 1: 'Gården', 2: 'Hagen (kon)', 3: 'Leran (grisen)', 4: 'Hagen (lammet)', 5: 'Hönsgården', 6: 'Gården igen' };

// ---- bilderna: laddas en gång ----
const CACHE = {}, RESERV = new Set();
async function karta(b) {
  if (CACHE[b]) return CACHE[b];
  if (DJURN.includes(b)) return CACHE[b] = await djurBild(b);
  if (b === 'faltkullar' && SPAR.bakgrund && SPAR.bakgrund !== 'nu') return CACHE[b] = await lad(`./flow/falt/${SPAR.bakgrund}.png`);   // samma val på 2–5
  if (b === 'faltlang') return CACHE[b] = bredare(await lad(SPAR.bakgrund && SPAR.bakgrund !== 'nu' ? `./flow/falt/${SPAR.bakgrund}.png` : BILDER[b]), 5.2);   // som i scenen; enklare val 7/12
  const s = BILDER[b], lista = Array.isArray(s) ? s : [s];
  for (const [i, src] of lista.entries()) { try { CACHE[b] = await lad(src); if (i) RESERV.add(b); return CACHE[b]; } catch { } }
  throw new Error('saknas: ' + b);
}
async function djurBild(n) {   // riggens vila med ögon och mun (som storyboard/uppslaget.js)
  const rig = await fetch(`${RQ}${n}-fyra/${n}-rigg.json`).then(r => r.json());
  const lager = await Promise.all(rig.lager.map(d => bild(`${RQ}${n}-fyra/${d === 'body' ? rig.kropp : rig.delar[d].fil}`)));
  const c = duk(rig.storlek, rig.storlek), q = c.getContext('2d'); for (const i of lager) q.drawImage(i, 0, 0);
  const ogon = Array.isArray(rig.oga[0]) ? rig.oga : [rig.oga];
  for (const [x, y, r] of ogon) { q.fillStyle = '#2a1d1a'; q.beginPath(); q.ellipse(x, y, r, r * 1.15, 0, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - r * 0.35, y - r * 0.4, r * 0.35, 0, 7); q.fill(); }
  return tex(trim(c));
}

// ---- boken ----
const SC = scenen(), { scen, cam, R } = SC;
skrivbord(scen, [['#E2563F', 2.15, 0.75, 0.5], ['#F2C23A', 2.35, 0.98, 0.35], ['#3F8FD2', -2.25, 1.15, -0.25]]);
const LAD_B = await karta('lada');
const { insida, satt } = await skapaBok(scen, { farg: '#5DA34E', figur: LAD_B.image, doodles: true, oppna: PARM, storlek: BOK });
satt(PARM[1] + 1);
const { kort, platt, pa } = kortmotor(scen, insida, { kskugga: ['28,52,18', 0.55, 0.26], paSkuggsida: true, mjuk: true });
let KULLAR;
{ const [HIMMEL, KBAK, KFRAM, M1, M2, M3, SOL] = await Promise.all(['himmel', 'kulle-bak', 'kulle-fram', 'moln-stor', 'moln-mellan', 'moln-liten', 'sol-bok'].map(n => lad(P + n + '.png')));
  KULLAR = [kort(bredare(KBAK, 5.2 * BOK), 2.15 / 5.2, 0, -0.6), kort(bredare(KFRAM, 6.2 * BOK), 1.95 / 6.2, 0.05, -0.47)];
  for (const k of KULLAR) k.m.receiveShadow = false;
  pa(bredare(HIMMEL, 1.5), 2.03, 0, 0.07 + 2.03 / 2, 0.004, 2.3 * BOK); pa(SOL, 0.5, 0.62, 1.05);
  [[M1, 0.22, -0.7, 1.0], [M2, 0.16, -0.3, 1.22], [M3, 0.13, 0.15, 1.12]].forEach(([m, h, x, y], i) => pa(m, h, x, y, 0.016 + 0.006 * i));
  platt(tex(mark('#7CCB4E', '#A2DE72', '#5DB040', vagen)), MW, 0, 0, MD, SIDA + 0.0004); }
ljuset(scen);

// ---- korten ----
const tillagda = o => { const f = scen.children.length; return () => scen.children.slice(f); };
async function bygg(it) {   // → { objs, picks }
  const map = await karta(it.b), efter = tillagda();
  const picks = [];
  if (it.platt) { picks.push(platt(map, it.platt, it.x, it.z, undefined, SIDA + 0.0012)); }
  else {
    const k = kort(map, it.h, it.x, it.z, { y: it.y != null ? SIDA + it.y : SIDA - (it.sank ?? fotSank(map.image)) * it.h, flik: !it.lagg });
    if (it.flip) k.m.scale.x = -1;
    if (it.lagg || (it.b === 'skruttligg' && RESERV.has('skruttligg'))) { k.m.rotation.z = Math.PI / 2; k.m.position.y = SIDA + k.w / 2 * 0.98; k.m.position.x = it.x + it.h / 2; }
    picks.push(k.m);
    if (it.b === 'appeltrad') { const s = it.h / 0.6, A = await karta('applet');
      for (const [dx, dy] of [[-0.07, 0.37], [0.04, 0.43], [0.13, 0.35]]) picks.push(kort(A, 0.05 * s, it.x + dx * s, it.z + 0.01, { y: SIDA + dy * s, flik: false }).m); }
  }
  return { objs: efter(), picks };
}

// ---- läget ----
const GRUND = await fetch('./layout.json').then(r => r.json());
{ const S = await fetch('../storyboard/uppslag-layout.json').then(r => r.json()); 
  const F = S.figurer, pos = { 1: { leo: F.leo1, karra: F.karra1 }, 3: { gris: F.gris } };   // figurerna för skalan, med Sannas lägen
  GRUND.forslag = Object.fromEntries(Object.entries(S.uppslag).map(([n, L]) => [n, [...L, ...GRUND.forslag[n].filter(i => i.las).map(i => pos[n]?.[i.b] ? { ...i, x: pos[n][i.b][0], z: pos[n][i.b][1] } : i)]])); }   // förslaget = det som nu ligger i scenen
const NYCKEL = 'lk075-granska-v2';
let SPAR = JSON.parse(localStorage.getItem(NYCKEL) || 'null') || { forslag: structuredClone(GRUND.forslag), notes: structuredClone(GRUND.notes) };
const spara = () => localStorage.setItem(NYCKEL, JSON.stringify(SPAR));
let UPP = 1, VER = 'forslag', VAL = -1, BYGGT = [];
const lista = () => VER === 'forslag' ? SPAR.forslag[UPP] : GRUND.nu[UPP];
const ar = it => VER === 'forslag' && !it.las;   // figurerna och "nu" går inte att ändra … figurerna går att flytta för skalan
const kanFlytta = () => VER === 'forslag';

async function byggAlla() {
  const utan = VER === 'forslag' && [1, 6].includes(UPP);   // BAKUTAN: gården har bara fältbandet
  for (const k of KULLAR) { k.m.visible = !utan; if (k.flik) k.flik.visible = !utan; }
  for (const b of BYGGT) for (const o of b.objs) { scen.remove(o); }
  BYGGT = [];
  for (const it of lista()) BYGGT.push(await bygg(it));
  ritaLista();
}
async function byggOm(i) {
  for (const o of BYGGT[i].objs) scen.remove(o);
  BYGGT[i] = await bygg(lista()[i]);
}

// ---- kameran ----
const D0 = DJURPOS[0], G0 = GOMD[0];
const VYER = {
  'Hela uppslaget': [v3(0.12, 0.62, 2.45), v3(0.12, 0.35, -0.3), 30],
  'Gården': [v3(0.02, 0.42, 1.45), v3(0.02, 0.26, -0.1), 32],
  'Halvbild': [v3(-0.12, 0.36, 1.35), v3(-0.12, 0.2, 0.08), 30],
  'Gömstället': [v3((D0 + G0) / 2, 0.32, 1.05), v3((D0 + G0) / 2, 0.16, GOMD[1] + 0.05), 30],
  'Djuret': [v3(D0 + 0.09, 0.29, DJURPOS[1] + 0.76), v3(D0 + 0.09, 0.2, DJURPOS[1]), 30],
};
const OC = new OrbitControls(cam, R.domElement); OC.mouseButtons = { LEFT: null, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE }; OC.enableDamping = true;
let VY = 'Hela uppslaget';
function satVy(n) { VY = n; const [p, m, f] = VYER[n]; cam.position.copy(p); cam.fov = f; cam.updateProjectionMatrix(); OC.target.copy(m); OC.update();
  document.querySelectorAll('#vyer button').forEach(b => b.classList.toggle('on', b.textContent === n)); }

// ---- välja och dra ----
const RC = new THREE.Raycaster(), MUS = new THREE.Vector2(), GOLV = new THREE.Plane(v3(0, 1, 0), -SIDA);
function alfa(hit) {
  const img = hit.object.material.map?.image; if (!img || !hit.uv) return 1;
  const c = img.getContext ? img : (img._c ||= (() => { const d = duk(img.width, img.height); d.getContext('2d').drawImage(img, 0, 0); return d; })());
  return c.getContext('2d').getImageData(Math.floor(hit.uv.x * (c.width - 1)), Math.floor((1 - hit.uv.y) * (c.height - 1)), 1, 1).data[3] / 255;
}
function musen(e) { const r = R.domElement.getBoundingClientRect(); MUS.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); RC.setFromCamera(MUS, cam); }
function plocka() {
  const alla = BYGGT.flatMap((b, i) => b.picks.map(m => [m, i])), mesh = new Map(alla);
  for (const h of RC.intersectObjects(alla.map(a => a[0]), false)) if (alfa(h) > 0.4) return mesh.get(h.object);
  return -1;
}
let DRAG = null;
R.domElement.addEventListener('pointerdown', e => {
  if (e.button !== 0) return; musen(e); VAL = plocka(); ritaLista(); visaInfo();
  if (VAL < 0 || !kanFlytta()) return;
  const p = RC.ray.intersectPlane(GOLV, v3()); if (!p) return;
  const it = lista()[VAL]; DRAG = { dx: it.x - p.x, dz: it.z - p.z, y0: e.clientY, z0: it.z, alt: e.altKey };
  R.domElement.setPointerCapture(e.pointerId); R.domElement.style.cursor = 'grabbing';
});
let vantar = false;
R.domElement.addEventListener('pointermove', async e => {
  if (!DRAG || vantar) return; musen(e); const it = lista()[VAL];
  if (DRAG.alt) it.z = +(DRAG.z0 + (e.clientY - DRAG.y0) * 0.004).toFixed(3);
  else { const p = RC.ray.intersectPlane(GOLV, v3()); if (!p) return; it.x = +(p.x + DRAG.dx).toFixed(3); it.z = +(p.z + DRAG.dz).toFixed(3); }
  vantar = true; await byggOm(VAL); vantar = false; visaInfo();
});
R.domElement.addEventListener('pointerup', () => { if (DRAG) { DRAG = null; spara(); ritaLista(); } R.domElement.style.cursor = 'grab'; });
addEventListener('keydown', async e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || VAL < 0 || !kanFlytta()) return;
  const it = lista()[VAL], k = e.key; let andrat = true;
  if (k === '+' || k === '=') it.platt ? it.platt = +(it.platt * 1.06).toFixed(3) : it.h = +(it.h * 1.06).toFixed(3);
  else if (k === '-') it.platt ? it.platt = +(it.platt / 1.06).toFixed(3) : it.h = +(it.h / 1.06).toFixed(3);
  else if (k === 'f' || k === 'F') it.flip = !it.flip;
  else if (k === 'l' || k === 'L') it.lagg = !it.lagg;
  else if (k === 'ArrowLeft') it.x = +(it.x - 0.01).toFixed(3); else if (k === 'ArrowRight') it.x = +(it.x + 0.01).toFixed(3);
  else if (k === 'ArrowUp') it.z = +(it.z - 0.01).toFixed(3); else if (k === 'ArrowDown') it.z = +(it.z + 0.01).toFixed(3);
  else if (k === 'Backspace' || k === 'Delete') { for (const o of BYGGT[VAL].objs) scen.remove(o); BYGGT.splice(VAL, 1); lista().splice(VAL, 1); VAL = -1; spara(); ritaLista(); visaInfo(); return; }
  else andrat = false;
  if (andrat) { e.preventDefault(); await byggOm(VAL); spara(); ritaLista(); visaInfo(); }
});

// ---- panelen ----
const $ = id => document.getElementById(id);
$('uppslag').innerHTML = Object.entries(NAMN).map(([n, t]) => `<button data-u="${n}">${n} ${t}</button>`).join('');
$('vyer').innerHTML = Object.keys(VYER).map(n => `<button>${n}</button>`).join('');
$('ny').innerHTML = Object.keys(BILDER).filter(b => !FIGURER.includes(b) && b !== 'applet').sort().map(b => `<option>${b}</option>`).join('');
document.querySelectorAll('#uppslag button').forEach(b => b.onclick = () => byt(+b.dataset.u));
document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { VER = b.dataset.v; document.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x === b)); VAL = -1; byggAlla(); visaInfo(); });
document.querySelectorAll('#vyer button').forEach(b => b.onclick = () => satVy(b.textContent));
$('bakgrund').onchange = async e => { SPAR.bakgrund = e.target.value; spara(); delete CACHE.faltlang; delete CACHE.faltkullar; await byggAlla(); };
$('lagg').onclick = async () => { if (!kanFlytta()) return; const b = $('ny').value; lista().push({ b, h: b === 'lerpol' ? undefined : 0.15, x: 0, z: -0.1, ...(b === 'lerpol' ? { platt: 0.8 } : {}) }); VAL = lista().length - 1; BYGGT.push(await bygg(lista()[VAL])); spara(); ritaLista(); visaInfo(); };
$('not').oninput = e => { SPAR.notes[UPP] = e.target.value; spara(); visaInfo(); };
const json = () => JSON.stringify({ forslag: SPAR.forslag, notes: SPAR.notes, bakgrund: SPAR.bakgrund || 'nu' });
$('spara').onclick = async () => { await navigator.clipboard.writeText(json()); $('status').textContent = 'Kopierat. Klistra in i chatten.'; };
$('ladda').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json()], { type: 'application/json' })); a.download = '075-uppslag.json'; a.click(); };
$('aterstall').onclick = async () => { if (!confirm('Återställ förslaget för alla uppslag?')) return; SPAR = { forslag: structuredClone(GRUND.forslag), notes: structuredClone(GRUND.notes) }; spara(); VAL = -1; await byggAlla(); visaInfo(); };

function ritaLista() {
  const L = lista();
  $('lista').innerHTML = L.map((it, i) => `<div data-i="${i}" class="${i === VAL ? 'val' : ''} ${it.las ? 'las' : ''}"><span>${it.b}${it.las ? ' (figur)' : ''}${it.lagg ? ' ↦ ligger' : ''}${RESERV.has(it.b) ? ' ⏳' : ''}</span>` +
    ['h', 'x', 'z'].map(f => `<input data-f="${f}" value="${f === 'h' && it.platt ? it.platt : it[f] ?? ''}" ${kanFlytta() ? '' : 'disabled'}>`).join('') + '</div>').join('');
  $('lista').querySelectorAll('div').forEach(d => d.onclick = e => { if (e.target.tagName !== 'INPUT') { VAL = +d.dataset.i; ritaLista(); visaInfo(); } });
  $('lista').querySelectorAll('input').forEach(inp => inp.onchange = async () => { const i = +inp.parentElement.dataset.i, it = lista()[i], f = inp.dataset.f, v = parseFloat(inp.value);
    if (isNaN(v)) return; if (f === 'h' && it.platt) it.platt = v; else it[f] = v; await byggOm(i); spara(); visaInfo(); });
  $('not').value = SPAR.notes[UPP] || ''; $('bakgrund').value = SPAR.bakgrund || 'nu';
}
function visaInfo() {
  const it = VAL >= 0 ? lista()[VAL] : null;
  $('info').textContent = `Uppslag ${UPP} · ${NAMN[UPP]} · ${VER === 'forslag' ? 'förslag' : 'nu i filmen'}` + (it ? ` · vald: ${it.b} h ${it.platt ?? it.h} x ${it.x} z ${it.z}` : '');
  $('anteckning').textContent = VER === 'forslag' ? (SPAR.notes[UPP] || '') : 'Så ser uppslaget ut i senaste förhandsvisningen (fix4).';
  $('anteckning').style.display = $('anteckning').textContent ? '' : 'none';
}
async function byt(n) { UPP = n; VAL = -1; document.querySelectorAll('#uppslag button').forEach(b => b.classList.toggle('on', +b.dataset.u === n)); await byggAlla(); visaInfo(); }

// ?u=3&v=nu&vy=Halvbild för stillbilder
const Q = new URLSearchParams(location.search);
if (Q.get('v') === 'nu') { VER = 'nu'; document.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === 'nu')); }
satVy(Q.get('vy') || 'Hela uppslaget'); await byt(+(Q.get('u') || 1));
function loop() { OC.update(); R.render(scen, cam); requestAnimationFrame(loop); }
loop(); window.KLAR = true;
