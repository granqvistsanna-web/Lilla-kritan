// Flygödlans unge (Dinoland 7): 3D-figur med ritat ansikte och rörelser. Modellen och benen: bygg-rigg.py. Hur den används: unge.md.
//   const U = await skapaFlygunge(THREE, { GLTFLoader, mergeVertices, kroppMat, konturMat });   scen.add(U.hel);
// U.hel har origo mitt mellan fötterna på marken och tittar mot +z. Höjd 1,89 utan skala. Varje bildruta: en pos (sta, ga, hoppa …), sedan ev. U.ansikte({ … }).

export async function skapaFlygunge(THREE, { GLTFLoader, mergeVertices, kroppMat, konturMat, bas = new URL('.', import.meta.url).href }) {
  const gltf = await new GLTFLoader().loadAsync(bas + 'flygodleunge-rigg.glb');
  let kropp; gltf.scene.traverse(o => { if (o.isSkinnedMesh) kropp = o; });
  const geo = kropp.geometry, P = geo.attributes.position, SI = geo.attributes.skinIndex, SW = geo.attributes.skinWeight, NV = P.count, skelett = kropp.skeleton;
  const BEN = Object.fromEntries(skelett.bones.map(b => [b.name, b])), NAMN = Object.keys(BEN), VILA = Object.fromEntries(NAMN.map(n => [n, BEN[n].position.clone()]));
  const GOLV = 0.948, TEX = kropp.material.map;
  kropp.material = kroppMat(TEX, geo); kropp.frustumCulled = false;
  { // konturskalet: mjuka normaler utan sömmar, samma skelett
    const g = new THREE.BufferGeometry(); for (const a of ['position', 'skinIndex', 'skinWeight']) g.setAttribute(a, geo.attributes[a]); g.setIndex(geo.index);
    const slat = mergeVertices(g, 1e-4); slat.computeVertexNormals(); const skal = new THREE.SkinnedMesh(slat, konturMat()); skal.bind(skelett, kropp.bindMatrix); skal.frustumCulled = false; kropp.add(skal); }
  const inre = new THREE.Group(); inre.position.y = GOLV; inre.add(gltf.scene); const hel = new THREE.Group(); hel.rotation.order = 'YXZ'; hel.add(inre);

  // ---- ansiktet: huvudets egna trianglar en gång till, med uv = vinklar från huvudets mitt, så allt ritas på huden och aldrig klipps ----
  const MITT = [-0.02, 0.2, 0], GX = 100, GY = [-50, 40], CB = 2048, CH = Math.round(CB * (GY[1] - GY[0]) / (2 * GX)), px = CB / (2 * GX), rad = Math.PI / 180;
  const duk = document.createElement('canvas'); duk.width = CB; duk.height = CH; const x = duk.getContext('2d'), tex = new THREE.CanvasTexture(duk); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  { const hi = NAMN.indexOf('huvud'), uv = new Float32Array(NV * 2), med = new Uint8Array(NV);
    for (let i = 0; i < NV; i++) { const a = P.getX(i) - MITT[0], b = P.getY(i) - MITT[1], c = P.getZ(i) - MITT[2], yaw = Math.atan2(a, c) / rad, pit = Math.atan2(b, Math.hypot(a, c)) / rad;
      let v = 0; for (let k = 0; k < 4; k++) if (SI.getComponent(i, k) === hi) v += SW.getComponent(i, k);
      med[i] = v > 0.6 && Math.abs(yaw) < GX && pit > GY[0] && pit < GY[1]; uv[2 * i] = (yaw + GX) / (2 * GX); uv[2 * i + 1] = (pit - GY[0]) / (GY[1] - GY[0]); }
    const I = geo.index.array, ny = []; for (let i = 0; i < I.length; i += 3) if (med[I[i]] && med[I[i + 1]] && med[I[i + 2]]) ny.push(I[i], I[i + 1], I[i + 2]);
    const g = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'skinIndex', 'skinWeight']) g.setAttribute(a, geo.attributes[a]); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ny);
    const m = new THREE.SkinnedMesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    m.bind(skelett, kropp.bindMatrix); m.frustumCulled = false; m.renderOrder = 2; kropp.add(m); }
  const A = { oga: [33, 11], ogaR: [9.4, 11.8], kind: [50, -6], kindR: 9, nasa: [4.5, -4.5], mun: [21, -15.5], munNed: 7.5 };   // grader: [åt sidan, uppåt]
  const X = g => (g + GX) * px, Y = g => (GY[1] - g) * px;
  let senast = '', UTTRYCK = {}, dold = { '-1': false, 1: false };
  // le 0–1, oppen 0–1 (glad öppen mun), o 0–1 (liten rund, förvånad), blunda 0–1, glad = leende ögonbågar, stor = större ögon, titta [åt sidan, uppåt] −1–1
  function ansikte({ le = 0.7, oppen = 0, o = 0, blunda = 0, glad = 0, stor = 1, titta = [0, 0] } = {}) {
    UTTRYCK = { le, oppen, o, blunda, glad, stor, titta };
    const nyckel = [le, oppen, o, blunda, glad, stor, ...titta, +dold[-1], +dold[1]].map(v => (+v).toFixed(2)).join(); if (nyckel === senast) return; senast = nyckel;
    x.clearRect(0, 0, CB, CH); x.lineCap = x.lineJoin = 'round';
    for (const s of [-1, 1]) { if (dold[s]) continue;
      const kx = X(s * A.kind[0]), ky = Y(A.kind[1] + 2 * glad), kr = A.kindR * px, gr = x.createRadialGradient(kx, ky, 0, kx, ky, kr); gr.addColorStop(0, 'rgba(255,92,108,.62)'); gr.addColorStop(.35, 'rgba(255,92,108,.5)'); gr.addColorStop(1, 'rgba(255,92,108,0)');
      x.save(); x.translate(0, ky); x.scale(1, .74); x.translate(0, -ky); x.fillStyle = gr; x.beginPath(); x.arc(kx, ky, kr, 0, 7); x.fill(); x.restore();
      const ex = X(s * A.oga[0]), ey = Y(A.oga[1]), rx = A.ogaR[0] * px * stor, ry = A.ogaR[1] * px * stor; x.fillStyle = x.strokeStyle = '#1d1416';
      if (glad > .5 || blunda > .85) { x.lineWidth = 2.6 * px; x.beginPath(); glad > .5 ? x.arc(ex, ey + .55 * ry, rx * .95, Math.PI * 1.14, Math.PI * 1.86) : x.arc(ex, ey - .3 * ry, rx * .95, Math.PI * .14, Math.PI * .86); x.stroke(); }
      else { const h = Math.max(.1, 1 - blunda); x.beginPath(); x.ellipse(ex, ey, rx, ry * h, 0, 0, 7); x.fill();
        if (h > .4) { const tx = titta[0] * .22 * rx, ty = -titta[1] * .22 * ry; x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + .28 * rx + tx, ey - .36 * ry * h + ty, .32 * rx, 0, 7); x.fill(); x.beginPath(); x.arc(ex - .28 * rx + tx, ey + .38 * ry * h + ty, .15 * rx, 0, 7); x.fill(); } }
      x.fillStyle = 'rgba(90,42,26,.85)'; x.beginPath(); x.ellipse(X(s * A.nasa[0]), Y(A.nasa[1]), 1.0 * px, .75 * px, 0, 0, 7); x.fill(); }
    // munnen: en båge under näbben, från kind till kind; öppen mun växer nedåt ur samma båge
    const [mx, my] = A.mun, b = mx * (1 - .75 * o), upp = 5 * le, ned = A.munNed * (1 - o), a = [X(-b), Y(my + upp * (1 - o))], c = [X(b), a[1]], m = [X(0), Y(my - ned)];
    x.strokeStyle = '#5a2a1a'; x.lineWidth = 1.5 * px;
    if (o > .05) { x.fillStyle = '#4a1e16'; x.beginPath(); x.ellipse(X(0), Y(my - 5), (2 + 2.4 * o) * px, (1.5 + 3.6 * o) * px, 0, 0, 7); x.fill(); x.stroke(); }
    else { if (oppen > .03) { const bot = Y(my - ned - 15 * oppen), form = () => { x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(...m, ...c); x.quadraticCurveTo(X(b * .55), bot, X(0), bot); x.quadraticCurveTo(X(-b * .55), bot, ...a); x.closePath(); };
        form(); x.fillStyle = '#4a1e16'; x.fill(); x.save(); form(); x.clip(); x.fillStyle = '#e07a7a'; x.beginPath(); x.ellipse(X(0), bot, b * .5 * px, 5.5 * oppen * px, 0, 0, 7); x.fill(); x.restore(); form(); x.stroke(); }
      x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(...m, ...c); x.stroke(); }
    tex.needsUpdate = true;
  }

  // syns(kamera) sist varje bildruta: ögat och kinden på den sida som vänder sig bort göms, annars blir det en flisa i huvudets kant
  const ov = new THREE.Vector3(), on = new THREE.Vector3(), kp = new THREE.Vector3(), HL = VILA.huvud.clone().add(VILA.kropp);
  function syns(kam) { hel.updateWorldMatrix(true, true); kam.getWorldPosition(kp);
    for (const s of [-1, 1]) { const g = A.oga[0] * rad, h = A.oga[1] * rad; on.set(s * Math.sin(g) * Math.cos(h), Math.sin(h), Math.cos(g) * Math.cos(h)); ov.copy(on).multiplyScalar(.5).add(new THREE.Vector3(...MITT)).sub(HL).applyMatrix4(BEN.huvud.matrixWorld);
      on.x = s * Math.sin(1.35 * g); on.transformDirection(BEN.huvud.matrixWorld); dold[s] = on.dot(kp.sub(ov).normalize()) < .12; kam.getWorldPosition(kp); }
    ansikte(UTTRYCK); }

  // ---- poserna: vinklar i radianer. Allt räknas om från vila varje gång, så samma t ger samma bild ----
  const ss = (v, a = 0, b = 1) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); }, sin = Math.sin, PI = Math.PI;
  const vrid = (n, a = 0, b = 0, c = 0) => BEN[n].rotation.set(a, b, c);
  const VTAK = .32;   // högre lyft och klorna går in i huvudet (mätt 2026-12-25: 0,4 ger 2 cm i modellens mått)
  function vingar(upp = -0.55, bak = 0.35, hand = 0.35, sned = 0) { upp = Math.min(VTAK, upp); sned = Math.min(VTAK - upp, Math.max(upp - VTAK, sned));   // upp 0 = rakt ut (som i modellen), minus = längs sidorna; bak viker dem bakåt; hand böjer handen; sned = skillnad mellan sidorna
    vrid('axelV', 0, -bak, -(upp + sned)); vrid('axelH', 0, bak, upp - sned); vrid('handV', 0, -hand, -.35 * upp); vrid('handH', 0, hand, .35 * upp); }
  function nolla() { for (const n of NAMN) { BEN[n].rotation.set(0, 0, 0); BEN[n].position.copy(VILA[n]); BEN[n].scale.setScalar(1); } hel.scale.setScalar(1); inre.position.set(0, GOLV, 0); inre.rotation.set(0, 0, 0); }
  // sulan på en fot i hel-rummet, och inre flyttas så att den hamnar i mål: foten står still medan kroppen rör sig
  const SULA = { V: new THREE.Vector3(-.21, -.945, 0), H: new THREE.Vector3(.21, -.945, 0) }, v3 = new THREE.Vector3(), m4 = new THREE.Matrix4();
  const ledkedja = n => { const l = []; for (let b = BEN[n]; b && b.isBone; b = b.parent) l.unshift(b); return l; }, KEDJA = { V: ledkedja('fotV'), H: ledkedja('fotH') }, LED0 = { V: new THREE.Vector3(), H: new THREE.Vector3() };
  for (const s of ['V', 'H']) for (const b of KEDJA[s]) LED0[s].add(VILA[b.name]);
  function sula(s, ut) { inre.updateMatrix(); m4.copy(inre.matrix); for (const b of KEDJA[s]) { b.updateMatrix(); m4.multiply(b.matrix); } return ut.copy(SULA[s]).sub(LED0[s]).applyMatrix4(m4); }
  function planta(s, X0, Z0, Y0 = 0) { sula(s, v3); inre.position.x += X0 - v3.x; inre.position.y += Y0 - v3.y; inre.position.z += Z0 - v3.z; }
  function luta(fram = 0, sida = 0) { inre.rotation.set(fram, 0, sida); for (const s of ['V', 'H']) { vrid('ben' + s, -fram, 0, 0); vrid('fot' + s, 0, 0, -sida); } }   // kroppen lutar, benen och fötterna står kvar
  const andas = t => { const a = sin(2 * PI * t / 2.6); BEN.kropp.scale.set(1 + .008 * a, 1 + .006 * a, 1 + .012 * a); return a; };

  // stå: andas, viftar lite på svansen. nick (minus = tittar upp), vand (plus = mot +x), lut = huvudet på sned
  function sta(t = 0, { nick = 0, vand = 0, lut = 0, fram = 0, vinge = -0.55, bak = 0.35, hand = 0.35, sned = 0, svans = 1 } = {}) {
    nolla(); luta(fram); const a = andas(t); vrid('huvud', nick - fram + .012 * a, vand, lut); vingar(vinge + .03 * a, bak, hand, sned);
    vrid('svans', 0, svans * .16 * sin(2 * PI * t / 1.9), 0); vrid('svans2', 0, svans * .24 * sin(2 * PI * t / 1.9 - .8), 0); planta('V', -.21, 0); }
  // gå som en pingvin: s = antal steg (växer jämnt), antal = hela gångens steg: första och sista steget är halva, så den börjar och slutar med fötterna ihop.
  // En fot står alltid stilla. Returnerar hur långt ungen kommit i modellens mått; hela gången är U.STEG * (antal - 1)
  const VAG = .5, LEN = .285, STEG = 2 * LEN * sin(VAG), landar = (i, n) => i < 0 ? 0 : i >= n - 1 ? landar(n - 2, n) : (i + 1) * STEG;   // var fot nummer i sätts ner
  function ga(s, { antal = 1e6, nick = 0, vand = 0, vagg = .17, vinge = -.3, svaj = 1 } = {}) {
    s = Math.min(antal - 1e-6, Math.max(0, s)); nolla(); const i = Math.floor(s), f = s - i, st = i % 2 ? 'H' : 'V', sv = i % 2 ? 'V' : 'H', teck = i % 2 ? -1 : 1, vikt = sin(PI * f);   // V bär: kroppen vaggar mot −x
    const Fs = landar(i - 1, antal), S0 = landar(i - 2, antal), S1 = landar(i, antal), z = (Fs + S0) / 2 + f * (S1 - S0) / 2, fz = S0 + (S1 - S0) * ss(f), as = v => Math.asin(Math.max(-.9, Math.min(.9, v / (2 * LEN) * 2)));
    const roll = teck * vagg * vikt; inre.rotation.set(.05, 0, roll); const vs = as(Fs - z), vb = as(fz - z);   // bärande benet går jämnt bakåt, det andra svänger fram
    vrid('ben' + st, -vs - .05, 0, 0); vrid('fot' + st, vs, 0, -roll); vrid('ben' + sv, -vb - .05 - .25 * vikt, 0, 0); vrid('fot' + sv, vb + .35 * vikt * (1 - f), 0, -roll);
    vrid('huvud', nick - .05 + .03 * sin(2 * PI * f), vand, -.75 * roll); vingar(vinge + .1 * sin(2 * PI * f), .2, .2, -teck * .2 * vikt * svaj); vrid('svans', 0, teck * .2 * vikt, 0); vrid('svans2', 0, .3 * sin(PI * s) * Math.min(1, s, antal - s), 0);
    planta(st, st === 'V' ? -.21 : .21, Fs); return z; }
  // hoppa: f 0–1 är ett hopp (hukar 0–0,22, luften 0,22–0,72, landar), hojd och langd i modellens mått. Returnerar hur långt fram den är
  function hoppa(f, { hojd = .32, langd = 0, nick = 0, vand = 0 } = {}) {
    nolla(); const l = Math.min(1, Math.max(0, (f - .22) / .5)), luft = 4 * l * (1 - l), huk = ss(f, 0, .15) * (1 - ss(f, .17, .24)), land = ss(f, .71, .78) * (1 - ss(f, .8, 1)), q = .16 * huk + .13 * land - .07 * luft * (1 - l);
    hel.scale.set(1 + .55 * q, 1 - q, 1 + .55 * q); inre.position.y = GOLV + hojd * luft; inre.position.z = langd * l; luta(.12 * huk + .06 * land);
    for (const s of ['V', 'H']) { vrid('ben' + s, .35 * luft * (l < .5 ? 1 : -.4) - .12 * huk, 0, 0); vrid('fot' + s, .3 * luft, 0, 0); }
    vrid('huvud', nick + .14 * huk + .1 * land - .12 * luft, vand, 0); vingar(-.5 + .8 * luft - .25 * huk, .3 * (1 - luft), .3 * (1 - luft)); vrid('svans', -.25 * luft, 0, 0); return langd * l; }
  // flaxa på stället: tar sats med vingarna. styrka 0–1, 2,6 slag i sekunden
  function flaxa(t, { styrka = 1, nick = -.1, vand = 0 } = {}) {
    nolla(); const w = 2 * PI * 2.6 * t, u = sin(w); luta(.04 * u * styrka); vrid('huvud', nick + .03 * sin(w - 1), vand, 0); vingar(-.55 + (.32 + .54 * u) * styrka, .3 * (1 - styrka) + .08, .2 + .35 * sin(w - 1.1) * styrka); vrid('svans', -.08 * u * styrka, 0, 0); vrid('svans2', 0, .1 * sin(w / 2), 0); planta('V', -.21, 0); }
  // ruska av sig skalet: f 0–1, huvudet först, sedan kroppen och svansen
  function ruska(f, { vand = 0 } = {}) {
    nolla(); const e = sin(PI * Math.min(1, Math.max(0, f))) ** .7, w = 2 * PI * 4 * f; luta(.05 * e, .035 * e * sin(w - .8)); vrid('huvud', .08 * e, vand + .3 * e * sin(w), .1 * e * sin(w - .4)); vingar(-.55 + .3 * e, .3, .3, .12 * e * sin(w - 1)); vrid('svans', 0, .3 * e * sin(w - 1.4), 0); vrid('svans2', 0, .4 * e * sin(w - 2.2), 0); planta('V', -.21, 0); }

  ansikte(); sta(0);
  return { hel, inre, kropp, BEN, geo, TEX, A, STEG, HOJD: 2.26, NABB: new THREE.Vector3(-.02, .12, .71), vrid, vingar, nolla, luta, planta, ansikte, syns, sta, ga, hoppa, flaxa, ruska };
}
