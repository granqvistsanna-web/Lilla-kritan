// Trollsländan i Dinoland (README.md här bredvid): modellen ur produktion/sculta/da1-trollslanda i kritig stil, och hur den flyger.
//   import { skapaTrollslanda, bana } from '../trollslanda/trollslanda.js';
//   const T = await skapaTrollslanda(THREE, GLTFLoader, { kritig: true });   scen.add(T.grupp);
//   const flyg = bana([P0, P1, …], [[a0, b0], [a1, b1], …], { blick: [...] });  // flygning i: P[i] → P[i+1] mellan a_i och b_i, däremellan svävar den
//   T.stall(t, flyg(t));   // flyg(t) är null utanför banan (då döljs den)
// Inget rörligt korn och ingen boil: kritstrecken räknas i kroppens vilorum och papperets tänder i bildens rum (står still).

const MODELL = new URL('../../sculta/da1-trollslanda/', import.meta.url).href;

// ---------- utseendet ----------

let NYCKEL = 0;
function unikNyckel() { return this._lkNyckel ??= 'trollslanda-' + NYCKEL++; }

const KRIT_GLSL = `
  float krH(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float krB(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(krH(i), krH(i + vec3(1,0,0)), f.x), mix(krH(i + vec3(0,1,0)), krH(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(krH(i + vec3(0,0,1)), krH(i + vec3(1,0,1)), f.x), mix(krH(i + vec3(0,1,1)), krH(i + vec3(1,1,1)), f.x), f.y), f.z); }
  /* kritstreck längs riktningen a: lågt brus längs strecket, högt tvärs över. Tonas mot medelvärdet när strecken blir mindre än en pixel
     (fwidth), annars gnistrar de när den flyger långt bort */
  float krDrag(vec3 p, vec3 a, vec3 b, vec3 c, float tat, float fro) {
    float v = krB(vec3(dot(p, a) * 6.0, dot(p, b) * tat, dot(p, c) * tat) + fro);
    float fin = 1.0 - smoothstep(0.35, 0.9, length(fwidth(p)) * tat);
    return mix(0.5, v, fin); }
  float krTand(vec3 p, float fro) { float fin = 1.0 - smoothstep(0.35, 0.9, length(fwidth(p)) * 260.0); return mix(1.0, smoothstep(0.2, 0.45, krB(p * 260.0 + fro)), fin); }`;

// kroppen: platt färg, mjuk volym (mörkare under, ljusare upptill), mörka kritstreck på undersidan och ljusa på ovansidan, brutna av papperets tänder
function kroppMat(THREE, farg, geo, { skugga = 0.9, ljus = 0.6, volym = 1 } = {}) {
  const m = new THREE.MeshBasicMaterial({ color: farg, fog: false, transparent: true });
  geo.computeBoundingBox(); const b = geo.boundingBox, S = 1 / Math.max(...b.getSize(new THREE.Vector3()).toArray());
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vKrP, vKrN, vKrV, vKrVN;\nvoid main() {').replace('#include <project_vertex>', `#include <project_vertex>
      vKrP = (position - vec3(${b.min.x.toFixed(4)}, ${b.min.y.toFixed(4)}, ${b.min.z.toFixed(4)})) * ${S.toFixed(5)}; vKrN = normal;
      vKrVN = normalize(normalMatrix * normal); vKrV = -mvPosition.xyz;`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vKrP, vKrN, vKrV, vKrVN;${KRIT_GLSL}
      void main() {`).replace('#include <map_fragment>', `#include <map_fragment>
      { vec3 p = vKrP, n = normalize(vKrN);
        float kant = 1.0 - smoothstep(0.1, 0.55, abs(dot(normalize(vKrVN), normalize(vKrV))));
        vec3 c = diffuseColor.rgb;
        float form = clamp(max(smoothstep(0.1, -0.8, n.y), 0.7 * kant), 0.0, 1.0);
        c = mix(c, c * (0.62 + 0.3 * c), ${volym.toFixed(3)} * 0.4 * form);
        c = mix(c, c + (vec3(1.0, 0.97, 0.92) - c) * 0.5, ${volym.toFixed(3)} * 0.24 * smoothstep(0.2, 0.9, n.y));
        /* mörka snedstreck undertill (kroppen är lång i z: strecken går snett bakåt-nedåt längs sidan) */
        float sk = clamp(max(smoothstep(0.05, -0.75, n.y), 0.45 * kant) * (0.7 + 0.6 * krB(p * 5.0)), 0.0, 1.0);
        float d1 = krDrag(p, normalize(vec3(0.25, 0.55, 0.8)), normalize(vec3(0.0, 0.82, -0.57)), vec3(0.96, -0.15, -0.2), 85.0, 0.0);
        float k = sk * (0.35 + 0.65 * smoothstep(0.3, 0.7, d1)) * krTand(p, 0.0);
        diffuseColor.rgb = mix(c, c * (0.6 + 0.3 * c), ${skugga.toFixed(3)} * k);
        /* ljusa streck åt andra hållet på ovansidan (rygg, huvud) */
        float upp = clamp(smoothstep(0.3, 0.85, n.y) * (0.6 + 0.8 * krB(p * 4.0 + 9.0)), 0.0, 1.0);
        float d2 = krDrag(p, normalize(vec3(-0.25, 0.5, -0.83)), normalize(vec3(0.0, 0.86, 0.52)), vec3(0.96, 0.15, 0.2), 85.0, 3.0);
        float l = upp * smoothstep(0.35, 0.75, d2) * krTand(p, 7.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, c + (vec3(1.0, 0.97, 0.92) - c) * 0.55, ${ljus.toFixed(3)} * l); }`);
  };
  m.customProgramCacheKey = unikNyckel;   // egen nyckel: annars delar three programmet (samma onBeforeCompile-text) och de bakade måtten blir fel
  return m;
}

// konturen: ett uppblåst skal (BackSide), lite ojämnt tjockt, och linjen bryts av papperets tänder i bildens rum (som Rosies kontur i &kritig)
function konturMat(THREE, farg, kritig) {
  const m = new THREE.MeshBasicMaterial({ color: farg, side: THREE.BackSide, fog: false, transparent: true });
  if (kritig) m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 p = floor(gl_FragCoord.xy / 1.5); float h = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.93, 0.88), 0.22 * step(0.78, h)); }`); };
  return m;
}

// vingarna: genomskinliga rutor med kritskraffering längs vingen och en mörkare kant; ådrorna mörkare och brutna av tänderna.
// opac är en uniform, så att oskärpekopiorna kan dela material med lägre täckning.
function vingMat(THREE, farg, geo, { adror, kritig }) {
  const opac = { value: 1 };
  const m = new THREE.MeshBasicMaterial({ color: farg, transparent: true, opacity: adror ? 0.75 : 0.5, side: THREE.DoubleSide, depthWrite: false, fog: false });
  geo.computeBoundingBox(); const b = geo.boundingBox, mitt = b.getCenter(new THREE.Vector3()), halv = b.getSize(new THREE.Vector3()).multiplyScalar(0.5);
  m.onBeforeCompile = s => {
    s.uniforms.uOpac = opac;
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec3 vVgP;\nvoid main() {').replace('#include <project_vertex>', `#include <project_vertex>
      vVgP = position;`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vVgP; uniform float uOpac;${KRIT_GLSL}
      void main() {`).replace('#include <map_fragment>', `#include <map_fragment>
      { vec3 q = (vVgP - vec3(${mitt.x.toFixed(4)}, ${mitt.y.toFixed(4)}, ${mitt.z.toFixed(4)})) / vec3(${Math.max(halv.x, 1e-3).toFixed(4)}, ${Math.max(halv.y, 1e-3).toFixed(4)}, ${Math.max(halv.z, 1e-3).toFixed(4)});
        vec3 p = vVgP * 2.0;
        ${!kritig ? '' : adror ? `
        diffuseColor.rgb *= 0.82;
        diffuseColor.a *= krTand(p * 0.6, 5.0) * 0.85 + 0.15;` : `
        float r = length(q.xz);
        float dr = krDrag(p, vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vec3(0.0, 1.0, 0.0), 90.0, 11.0);   /* skrafferingen går längs vingen (x) */
        float h = smoothstep(0.35, 0.7, dr) * krTand(p * 0.7, 2.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.72, 0.7 * h);
        diffuseColor.a *= 0.5 + 0.7 * h;
        float rand = smoothstep(0.72, 0.92, r);   /* mörkare kritkant runt rutan */
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.62, rand);
        diffuseColor.a = mix(diffuseColor.a, 0.85, rand * krTand(p * 0.6, 4.0));`}
        diffuseColor.a *= uOpac; }`);
  };
  m.customProgramCacheKey = unikNyckel;
  return { m, opac };
}

/**
 * Bygger trollsländan. Returnerar { grupp, stall(t, läge), vingar }.
 * opts: kritig (true), skala (0.85, som i scenen), kontur ('#2C5A86'), modell (mappen med trollslanda.glb + rigg.json),
 *       oskarpa (2: oskärpekopior per vinge och sida), mergeVertices (annars importeras den ur three/addons).
 */
export async function skapaTrollslanda(THREE, GLTFLoader, opts = {}) {
  const { kritig = true, skala = 0.85, kontur = '#2C5A86', modell = MODELL, oskarpa = 2, tjock = 0.0055 } = opts;
  const mergeVertices = opts.mergeVertices ?? (await import('three/addons/utils/BufferGeometryUtils.js')).mergeVertices;
  const g = (await new GLTFLoader().loadAsync(modell + 'trollslanda.glb')).scene, R = await (await fetch(modell + 'rigg.json')).json();
  const grupp = new THREE.Group(), kropp = new THREE.Group(), ogon = new THREE.Group(), meshar = [], vingar = [];
  grupp.add(kropp); kropp.add(ogon); ogon.position.y = 0.03;
  let kroppFarg = null, ogonGeo = null;
  g.updateMatrixWorld(true); g.traverse(o => o.isMesh && meshar.push(o));
  const skal = (geo, e) => { const sk = geo.clone(); for (const n of Object.keys(sk.attributes)) if (n !== 'position') sk.deleteAttribute(n); const m = mergeVertices(sk, 1e-4); m.computeVertexNormals();
    const p = m.attributes.position, nn = m.attributes.normal;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = kritig ? 0.9 + 0.1 * Math.sin(x * 61 + y * 47) * Math.sin(z * 53 - y * 29) : 1;   // linjen lite ojämnt tjock, fast på kroppen
      p.setXYZ(i, x + e * k * nn.getX(i), y + e * k * nn.getY(i), z + e * k * nn.getZ(i)); } return m; };
  for (const o of meshar) {
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld), c = o.material.color.clone();
    if (!o.name.startsWith('vinge')) {
      const oga = ['ogon', 'pupiller', 'glans'].includes(o.name), dit = oga ? ogon : kropp; if (oga) geo.translate(0, -0.03, 0);
      if (o.name === 'kropp') kroppFarg = c; if (o.name === 'ogon') ogonGeo = geo;
      const mat = kritig && o.name === 'kropp' ? kroppMat(THREE, c, geo) : kritig && o.name === 'ogon' ? kroppMat(THREE, c, geo, { skugga: 0.35, ljus: 0, volym: 0.6 }) : new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: true });
      const me = new THREE.Mesh(geo, mat); me.name = o.name; dit.add(me);
      if (o.name === 'kropp' || o.name === 'ogon') dit.add(new THREE.Mesh(skal(geo, tjock), konturMat(THREE, new THREE.Color(kontur), kritig)));
      continue; }
    const bas = o.name.slice(0, 8), v = R.vridpunkter[bas], vp = new THREE.Vector3(v[0], v[2], -v[1]);   // Sculta (Z upp) → glTF (Y upp)
    let l = vingar.find(x => x.bas === bas);
    if (!l) { l = { bas, sida: Math.sign(vp.x), bak: bas.endsWith('b'), leder: [] };
      for (let k = 0; k <= oskarpa; k++) { const n = new THREE.Group(); n.position.copy(vp); kropp.add(n); l.leder.push({ n, opac: [] }); }
      vingar.push(l); }
    geo.translate(-vp.x, -vp.y, -vp.z);
    l.leder.forEach((led, k) => { const { m, opac } = vingMat(THREE, c, geo, { adror: o.name.endsWith('adror'), kritig }); led.opac.push(opac); led.n.add(new THREE.Mesh(geo, m)); });
  }
  // ögonlocken: ett blått skal strax utanför varje öga (i kroppens färg, med en mörk lockkant) som glider ner över ögat när den blinkar.
  // Skalet täcker helt och ritas efter ögonen (skapas sist), så ögonvitan bakom döljs. uLock 0 = öppet, 1 = stängt.
  const lock = { value: 0 };
  if (ogonGeo && kroppFarg) {
    const g2 = ogonGeo.clone(), pos = g2.attributes.position, mitt = [[0, 0, 0, 0], [0, 0, 0, 0]];
    for (let i = 0; i < pos.count; i++) { const m = mitt[pos.getX(i) < 0 ? 0 : 1]; m[0] += pos.getX(i); m[1] += pos.getY(i); m[2] += pos.getZ(i); m[3]++; }
    for (const m of mitt) for (let k = 0; k < 3; k++) m[k] /= Math.max(1, m[3]);
    let yMin = 1e9, yMax = -1e9;
    for (let i = 0; i < pos.count; i++) { const m = mitt[pos.getX(i) < 0 ? 0 : 1];
      pos.setXYZ(i, m[0] + 1.1 * (pos.getX(i) - m[0]), m[1] + 1.1 * (pos.getY(i) - m[1]), m[2] + 1.1 * (pos.getZ(i) - m[2])); yMin = Math.min(yMin, pos.getY(i)); yMax = Math.max(yMax, pos.getY(i)); }
    g2.computeBoundingBox();
    const lm = kritig ? kroppMat(THREE, kroppFarg, g2, { skugga: 0.5, ljus: 0.4, volym: 0.8 }) : new THREE.MeshBasicMaterial({ color: kroppFarg, fog: false });
    lm.transparent = true; lm.depthWrite = true; lm.side = THREE.DoubleSide; lm.customProgramCacheKey = unikNyckel;   // genomskinligt pass som resten (scenens kort ritas där med renderOrder), men skriver djup
    const f0 = lm.onBeforeCompile;
    lm.onBeforeCompile = s => { f0?.(s); s.uniforms.uLock = lock;
      s.vertexShader = s.vertexShader.replace('void main() {', 'varying float vLkY;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\n vLkY = position.y;');
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying float vLkY; uniform float uLock;\nvoid main() {').replace('#include <map_fragment>', `#include <map_fragment>
        { float kant = ${yMax.toFixed(4)} - uLock * ${(yMax - yMin + 0.004).toFixed(4)};   /* lockets underkant glider uppifrån och ner */
          if (uLock < 0.001 || vLkY < kant) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${new THREE.Color(kontur).toArray().map(v => v.toFixed(3)).join(', ')}), 1.0 - smoothstep(0.0, ${((yMax - yMin) * 0.12).toFixed(4)}, vLkY - kant)); }`); };
    ogon.add(new THREE.Mesh(g2, lm));
    // pupillerna och glansen sticker ut ur locket: de klipps vid lockets kant i stället (det som ligger under locket syns inte)
    for (const me of ogon.children.filter(c => c.name === 'pupiller' || c.name === 'glans')) { const pm = me.material, f1 = pm.onBeforeCompile;
      pm.onBeforeCompile = s => { f1?.(s); s.uniforms.uLock = lock;
        s.vertexShader = s.vertexShader.replace('void main() {', 'varying float vLkY;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\n vLkY = position.y;');
        s.fragmentShader = s.fragmentShader.replace('void main() {', 'varying float vLkY; uniform float uLock;\nvoid main() {').replace('#include <map_fragment>', `#include <map_fragment>
          if (uLock > 0.001 && vLkY > ${yMax.toFixed(4)} - uLock * ${(yMax - yMin + 0.004).toFixed(4)}) discard;`); };
      pm.customProgramCacheKey = unikNyckel; } }
  grupp.scale.setScalar(skala); grupp.visible = false;
  const BAS_NICK = -0.12;   // nosen lite uppåt, som i scenen
  const BLINK = [1.0, 3.0, 5.6, 7.9, 9.8, 10.15, 12.4, 14.6, 17.3, 19.5, 19.85, 22.2, 24.8];

  /** stall(t, läge): läget från bana() (eller scenens egen { p, rikt }). rikt räknas bara vågrätt: kroppen hålls vågrät.
   *  läge.vila 0–1: sitter (vingarna stilla och lite utfällda). läge.lut / läge.nick / läge.fart kommer från bana(). */
  function stall(t, L) {
    grupp.visible = !!L; if (!L) return;
    const { p, rikt, vila = 0, lut = 0, nick = 0, fart = 0 } = L;
    grupp.position.copy(p);
    const fram = new THREE.Vector3(rikt.x, 0, rikt.z); if (fram.lengthSq() < 0.04) fram.set(-1, 0, 0.3);
    grupp.lookAt(p.clone().add(fram));
    grupp.rotateZ(lut * (1 - vila)); grupp.rotateX(BAS_NICK * (1 - vila) + nick * (1 - vila));
    // vingarna: snabbt slag (9 Hz svävande, 10,5 när den flyger), fram- och bakvingarna i motfas när den svävar och en kvarts slag isär i flykten,
    // ritade som en mjuk solfjäder (huvudvingen + oskärpekopior före och efter i slaget). Fasen integreras inte: frekvensen byts mjukt via fart.
    const hz = 9 + 1.5 * fart, amp = (0.42 + 0.1 * fart) * (1 - 0.95 * vila), fas0 = 2 * Math.PI * hz * t, dfas = Math.PI * (1 - 0.5 * fart);
    for (const l of vingar) l.leder.forEach((led, k) => {
      const ofs = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.3 / oskarpa;   // kopiorna ligger ±0,3 rad bakåt/framåt i slaget
      const fas = fas0 + (l.bak ? dfas : 0) - ofs;
      led.n.rotation.z = l.sida * (amp * Math.sin(fas) + 0.2 - 0.05 * vila);   // slaget kring en liten V-ställning (0,2 rad), så att rutorna syns även rakt från sidan
      led.n.rotation.y = l.sida * (l.bak ? -1 : 1) * 0.08 * vila;   // sitter: vingarna lite framåt/bakåt utfällda
      const o = vila > 0.98 ? (k === 0 ? 1 : 0) : k === 0 ? 0.8 + 0.2 * vila : 0.3 * (1 - vila);
      for (const u of led.opac) u.value = o; });
    // blinkar: locket ner på 0,08 s, stängt 0,05 s, upp på 0,14 s. Fasta tider (27 s varv), ibland två blink i rad; L.blink (sekunder, egen lista) tar över
    const BL = L.blink ?? BLINK, tt = L.blink ? t : t % 27;
    lock.value = BL.reduce((a, b) => { const d = tt - b; return Math.max(a, d < 0 ? 1 - Math.min(1, -d / 0.08) : d < 0.05 ? 1 : 1 - Math.min(1, (d - 0.05) / 0.14)); }, 0) * (1 - 0.6 * vila);
  }
  return { grupp, stall, vingar, lock };
}

// ---------- rörelsen ----------

const v3 = (V, a) => new V(a[0], a[1], a[2]), arr = v => [v.x, v.y, v.z];
const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
const smoother = u => (u = Math.min(1, Math.max(0, u)), u * u * u * (u * (6 * u - 15) + 10));
// pilen: snabbt iväg och hård inbromsning sist (största farten vid 40 %); fjädern efteråt ger den lilla översvängningen
const pil = u => { u = Math.min(1, Math.max(0, u)); const w = 1 - Math.pow(1 - u, 1.6); return smooth(w); };

/**
 * bana(punkter, tider, opts) → (t) => { p, rikt, fart, lut, nick, svav } | null
 *   punkter: Vector3, svävpunkterna P0 … Pn. tider: [[a, b], …], flygning i går P[i] → P[i+1] mellan a och b; mellan b_i och a_{i+1} svävar den vid P[i+1].
 *   Första flygningen är "lyftet" (lugnt ut ur bladen, ingen översvängning), sista är "avfärden" (lyfter först, sedan allt fortare bort i en båge).
 *   opts.blick[i]: riktning (Vector3) den vänder sig mot när den svävar vid P[i] (annars den riktning den kom i).
 *   opts.bage: hur högt pilarna bågnar uppåt (0,06 m). opts.gung: svävgungningens storlek (1). opts.fjader: [ω, ζ] för följet (9, 0,42).
 *   opts.avfard: { upp: m, sida: Vector3 } styr avfärdens båge.
 *   opts.via[i]: en punkt (Vector3) flygning i bågnar mot, för att ta sig runt något i stället för genom det (kronans kant, en stam).
 *   opts.sitt: index på punkter där den landar och sitter (en druva): mjuk landning ovanifrån utan översvängning (kroppen går aldrig in i det den
 *   landar på), stilla utan gungning medan den sitter, vila 0→1 på 0,3 s efter landningen och 1→0 på 0,2 s före lyftet, som läget.vila.
 * Kroppen följer en mjuk målbana med en dämpad fjäder (räknad en gång i 240 Hz från början, så seek i vilken ordning som helst ger samma bild):
 * den släpar 0,1 s, bromsar in med en liten översvängning, lutar in i svängarna (lut) och nickar lite när den gasar och bromsar (nick).
 */
export function bana(punkter, tider, opts = {}) {
  const V = punkter[0].constructor, P = punkter.map(arr), F = tider, n = F.length;
  const { bage = 0.06, gung = 1, fjader: [W, Z] = [9, 0.42], blick = [] } = opts, via = (opts.via ?? []).map(v => v && arr(v));
  const sitt = new Set(opts.sitt ?? []), ofs = (i, t) => sitt.has(i) ? [0, 0, 0] : svavOfs(t);
  const landar = i => sitt.has(i + 1) && i < n - 1;   // flygning i slutar på en sittpunkt
  const upp = opts.avfard?.upp ?? 0.6, sidan = opts.avfard?.sida ? arr(opts.avfard.sida) : null;
  const T0 = F[0][0], T1 = F[n - 1][1], DT = 1 / 240, N = Math.ceil((T1 - T0) / DT) + 2;
  const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const len = a => Math.hypot(a[0], a[1], a[2]), mix = (a, b, u) => add(a, sub(b, a), u);
  const bez = (a, c, b, u) => add(add(a.map(x => x * (1 - u) ** 2), c.map(x => x * 2 * u * (1 - u))), b.map(x => x * u * u));
  // svävandet: mjuk gungning upp och ner (0,7 Hz, 2,5 cm) och en liten drift (1,5 cm) i frekvenser som inte går jämnt upp
  const svavOfs = t => [0.015 * gung * Math.sin(2 * Math.PI * 0.37 * t + 1.1), 0.025 * gung * Math.sin(2 * Math.PI * 0.7 * t), 0.012 * gung * Math.sin(2 * Math.PI * 0.29 * t + 2.3)];
  // målbanan
  function mal(t) {
    const i = F.findIndex(([a, b]) => t >= a && t < b);
    if (i >= 0) { const [a, b] = F[i], u = (t - a) / (b - a), A = P[i], B = P[i + 1], d = len(sub(B, A));
      const ga = add(A, ofs(i, a)), gb = add(B, ofs(i + 1, b));   // gungningen följer med in i och ut ur flygningen, inget hopp
      if (landar(i)) return bez(ga, via[i] ?? [gb[0], Math.max(ga[1], gb[1] + 0.25), gb[2]], gb, smoother(u));   // landningen: över punkten först, sedan mjukt ner
      if (i === 0) return via[0] ? bez(ga, via[0], gb, smoother(u)) : mix(ga, gb, smoother(u));   // lyftet
      if (i === n - 1) { const c = via[i] ? via[i].slice() : add(ga, [0, upp, 0]); if (sidan) c[0] += sidan[0] * 0.4, c[2] += sidan[2] * 0.4;   // avfärden: upp först, sedan bort, långsamt i början
        return bez(ga, c, gb, Math.pow(smooth(u * 0.85) / smooth(0.85), 1.0)); }
      const e = pil(u); if (via[i]) return bez(ga, via[i], gb, e);   // runt något (kronans kant): en båge via punkten
      const p = mix(ga, gb, e); p[1] += bage * Math.min(1, d) * Math.sin(Math.PI * e); return p; }
    if (t < T0) return P[0];
    const j = F.findIndex(([a]) => a > t) - 1; return add(P[Math.max(0, j) + 1], ofs(Math.max(0, j) + 1, t));
  }
  // fjädern + riktningen, en gång
  const X = new Float64Array(N * 3), Vv = new Float64Array(N * 3), A = new Float64Array(N * 3), H = new Float64Array(N);
  let x = mal(T0).slice(), v = [0, 0, 0];
  let h = (() => { const d = sub(P[1], P[0]); return Math.atan2(d[0], d[2]); })(), mPrev = mal(T0);
  for (let k = 0; k < N; k++) {
    const t = T0 + k * DT, m = mal(t), a = add(m.map((q, i) => W * W * (q - x[i])), v, -2 * Z * W);
    v = add(v, a, DT); x = add(x, v, DT);
    if (sitter(t)) { x = m.slice(); v = [0, 0, 0]; a.fill(0); }   // sitter: exakt på punkten, lyfter från stillastående
    X.set(x, 3 * k); Vv.set(v, 3 * k); A.set(a, 3 * k);
    // riktningen: målbanans vågräta fart (den ligger före kroppen, så den vänder sig strax innan den far iväg); svävande mot blick[i]
    const mv = sub(m, mPrev).map(q => q / DT); mPrev = m;
    const sp = Math.hypot(mv[0], mv[2]), j = F.findIndex(([a2, b2]) => t >= a2 && t < b2);
    let mal_h = null;
    if (sp > 0.25) mal_h = Math.atan2(mv[0], mv[2]);
    else if (j < 0) { const i2 = F.findIndex(([a2]) => a2 > t) ; const bi = i2 < 0 ? n : i2; const bl = blick[bi]; if (bl) mal_h = Math.atan2(bl.x, bl.z); }
    if (mal_h !== null) { let d = mal_h - h; d = Math.atan2(Math.sin(d), Math.cos(d)); h += d * Math.min(1, (sp > 0.25 ? 7 : 3) * DT); }
    H[k] = h;
  }
  function sitter(t) { if (F.some(([a, b]) => t >= a && t < b)) return null; const i2 = F.findIndex(([a]) => a > t), hi = i2 < 0 ? n : i2;
    return sitt.has(hi) ? [F[hi - 1][1], i2 < 0 ? T1 + 1 : F[hi][0]] : null; }
  const fartMax = 3.0;   // m/s som räknas som full fart (vingslag, fasskillnad)
  return t => {
    if (t < T0 || t > T1) return null;
    const f = (t - T0) / DT, k = Math.min(N - 2, Math.floor(f)), u = f - k, at = (B, i) => B[3 * k + i] * (1 - u) + B[3 * (k + 1) + i] * u;
    let p = [0, 1, 2].map(i => at(X, i)); const vel = [0, 1, 2].map(i => at(Vv, i)), acc = [0, 1, 2].map(i => at(A, i));
    const hh = H[k] + Math.atan2(Math.sin(H[k + 1] - H[k]), Math.cos(H[k + 1] - H[k])) * u;
    const fwd = [Math.sin(hh), 0, Math.cos(hh)], lat = [fwd[2], 0, -fwd[0]];   // lat pekar åt vänster om kroppen
    const aF = acc[0] * fwd[0] + acc[2] * fwd[2], aL = acc[0] * lat[0] + acc[2] * lat[2];
    const fart = Math.min(1, Math.hypot(vel[0], vel[1], vel[2]) / fartMax);
    const svav = F.some(([a, b]) => t >= a && t < b) ? 0 : 1, si = sitter(t), li = F.findIndex(([a, b], i) => t >= a && t < b && landar(i));
    if (si) p = mal(t); else if (li >= 0) p = mix(p, mal(t), smoother((t - F[li][0]) / (F[li][1] - F[li][0]) * 2 - 1));   // landningen: sista halvan läggs exakt på målbanan
    const vila = si ? Math.min(1, (t - si[0]) / 0.3) * Math.min(1, Math.max(0, (si[1] - t) / 0.2)) : 0;
    return { p: v3(V, p), rikt: v3(V, fwd), fart,
      lut: Math.max(-0.35, Math.min(0.35, -0.03 * aL)),    // lutar in i svängen (ca 2,5° per m/s²), högst 20°
      nick: Math.max(-0.18, Math.min(0.18, 0.03 * aF)),     // nosen ner när den gasar, upp när den bromsar
      svav, vila };
  };
}
