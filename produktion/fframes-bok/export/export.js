// Exporten av ett avsnitts bok till fframes: window.exportera() ger { glb (base64), uppslag, rader } till ../exportera.mjs.
// Samma lösningar för glTF som provet (produktion/fframes-prov/bok/three/scen.js). Avsnittet väljs med ?avsnitt=avsnitt/NNN-namn.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { forbered } from './forbered.js';
import { stall, rader, scenen, ljuset, PARM, SLUTET } from '/produktion/three-rum/popupbok/uppslag.js';
import { SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';

const AV = new URLSearchParams(location.search).get('avsnitt');
const { byggUppslaget } = await import(`/${AV}/storyboard/uppslaget.js`);
const { scen } = scenen();
const U = await byggUppslaget(scen);
const { hemi, ljus } = ljuset(scen, U.LJUS ?? { himmel: ['#F4F8FF', '#C8D2DC', 2.3], sol: ['#FFF6EA', 2.0], hojd: 4.4 });   // som boken.js (ändrar de bortre kullarnas material); U.LJUS: avsnittets ljus (097 BONDGARD)
const lista = a => a.map((k, i) => [k, i]);
// kort med namn: [namn, kort]. Nya avsnitt ger listan själva (U.KORT i storyboard/uppslaget.js); utan den 072:s kort
const KORT = U.KORT ?? [...lista(U.BAK).map(([k, i]) => [`bak-${i}`, k]), ...lista(U.GRANAR).map(([k, i]) => [`gran-${i}`, k]), ...lista(U.SAKER).map(([k, i]) => [`sak-${i}`, k]),
  ['trad', U.TRAD], ['ek', U.EK], ['sten', U.STEN], ['driva-liten', U.DRIVA_LITEN], ['driva-bak', U.DRIVA_BAK], ['driva-fram', U.DRIVA_FRAM],
  ['skrkort', U.SKRKORT], ['ankskrkort', U.ANKSKRKORT]];

window.exportera = async () => {
  const parmen = scen.getObjectByName('parmen');
  if (!parmen) throw new Error('ingen parmen');
  // slutet: medaljongens mitt C och pärmens djup DJ med pärmen stängd (uppslag.js kamera().slutet)
  const slutet = (() => { const parm = U.insida.parent, fram = parm.children[0], DJ = 2 * fram.position.z, r = parm.rotation.x;
    parm.rotation.x = 0; parm.updateMatrixWorld(true); const C = fram.localToWorld(new THREE.Vector3(0, 0.02, SLUTET.medaljong * DJ)).toArray(); parm.rotation.x = r; parm.updateMatrixWorld(true); return { C, DJ }; })();
  U.satt(PARM[1]);   // boken helt öppen
  for (const [n, k] of KORT) { k.m.name = n; if (k.flik) k.flik.name = n + '-flik'; stall(k, 1); }
  if (U.ISEN) U.ISEN.name = 'isen'; if (U.SOLEN) U.SOLEN.name = 'solen'; (U.MOLNEN ?? []).forEach(k => k.m.name = `moln-${k.i}`);
  let kant = null; scen.traverse(o => { if (o.isMesh && o.geometry.type === 'ExtrudeGeometry' && Array.isArray(o.material) && o.parent === scen) { o.name = 'iskant'; kant = o; } });
  // himlen och marken: ogenomskinliga, med papperet i hörnen, så att de ritas först
  const botten = (o, farg) => { const i = o.material.map.image, c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), x = c.getContext('2d');
    x.fillStyle = farg; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = o.material.map.flipY;
    o.material = new THREE.MeshLambertMaterial({ map: t }); };
  let stor = null; parmen.traverse(o => { if (o.isMesh && o.geometry.parameters?.height > 1.5 && (!stor || o.geometry.parameters.height > stor.geometry.parameters.height)) stor = o; });
  botten(stor, '#FBF6EA'); stor.name = 'himlen';
  let mark = U.MARK ?? null; if (!mark) scen.traverse(o => { const p = o.isMesh && o.geometry.parameters; if (p && o.geometry.type === 'PlaneGeometry' && Math.abs(p.width - 3.9) < 0.01 && Math.abs(p.height - 2.26) < 0.01) mark = o; });
  botten(mark, '#FBF6EA'); mark.name = 'marken';
  const omatt = forbered(scen);
  scen.remove(hemi, ljus);
  const glb = await new GLTFExporter().parseAsync(scen, { binary: true, onlyVisible: false });
  const b = new Uint8Array(glb); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  const v = a => a.map(x => x.isVector3 ? x.toArray() : x), r4 = x => +x.toFixed(5);
  const uppslag = { parm: PARM, sida: SIDA, slutet,
    kort: KORT.map(([namn, k]) => ({ namn, flik: k.flik ? namn + '-flik' : null, x: k.x, y: k.y, z: k.z, h: k.h, w: k.w, hog: k.hog, skugga: k.m.receiveShadow !== false })),   // skugga: glTF har ingen receiveShadow (072:s kullar, granar, buskar tar ingen)
    moln: (U.MOLNEN ?? []).map(k => ({ namn: `moln-${k.i}`, x: k.x, i: k.i })),
    vyer: Object.fromEntries((U.KORT ? Object.keys(U.VY) : ['in', 'damm', 'uppslag', 'drivan', 'is', 'anka', 'ring', 'ankhej', 'skr'])
      .flatMap(n => { try { return [[n, v(U.VY[n]()).map(x => Array.isArray(x) ? x.map(r4) : x)]]; } catch { return []; } })) };   // vyer som behöver figurens plats (g) räknas i Rust
  const RD = rader(await import(`/${AV}/storyboard/rader.mjs`));
  const rj = JSON.parse(JSON.stringify({ RAD: RD.RAD, ROST: RD.ROST, ORD: RD.ORD, ROSTMAPP: RD.ROSTMAPP, MATTA: RD.MATTA, DURATION: RD.DURATION }));
  return { glb: btoa(s), uppslag: JSON.stringify(uppslag, null, 1), rader: JSON.stringify(rj, null, 1), omatt };
};
window.ready = Promise.resolve(true);
