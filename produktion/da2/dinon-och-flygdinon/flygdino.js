// Flygödlans 3D-rigg som modul, portad ur produktion/meshy-prov/da1-flygodla/index.html (README.md där).
//   const F = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat, konturMat });   min.add(F.hel);
//   kroppMat(TEX, geo) och konturMat() ger materialen. F.flygpose() / F.markpose(), F.vrid, F.vingar, F.nollst, F.ogon(b, glad, stor), F.mun({ le, oppen, o }).
//   F.syns(kamera) varje bildruta, efter posen: döljer det i ansiktet som vänder sig bort.

export async function skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat, konturMat, bas = '../../meshy-prov/da1-flygodla/', ogonSkala = 1 }) {
  // ---- modellen: geometrin i världens mått, huvudet rätat framåt ----
  const gltf = await new GLTFLoader().loadAsync(bas + 'flygodla.glb');
  let kalla; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => o.isMesh && (kalla ??= o));
  const geo = kalla.geometry.clone(); geo.applyMatrix4(kalla.matrixWorld);
  const P = geo.attributes.position, N = geo.attributes.normal, NV = P.count;
  const ss = (x, a, b) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

  // riggen (uppmätt i flygodla.glb 20/12): leder i modellens rum
  const RIGG = {
    kropp: [0, 0, 0],
    huvud: [-0.01, 0.06, 0.06],                       // halsen är smalast vid y 0,08
    axelV: [-0.22, -0.04, 0], handV: [-0.48, 0.0, 0],  // vingen börjar vid |x| 0,2, handen (klorna) vid |x| 0,48
    axelH: [0.22, -0.04, 0], handH: [0.48, 0.0, 0],
    benV: [-0.09, -0.42, -0.1], benH: [0.09, -0.42, -0.1],
    svans: [0, -0.33, -0.22],
    fotV: [-0.115, -0.53, -0.13], fotH: [0.115, -0.53, -0.13],   // fotleden: tassen under (y −0,53 … −0,585) kan vinklas fram och stå platt (Sanna 20/12: "kan fötterna stå på marken")
  };
  const NAMN = Object.keys(RIGG), IDX = Object.fromEntries(NAMN.map((n, i) => [n, i]));
  function vikter(x, y, z) {
    const ax = Math.abs(x), w = {};
    const vinge = ss(ax, 0.18, 0.28) * Math.max(1 - ss(y, 0.03, 0.09), ss(ax, 0.26, 0.3));
    const hand = ss(ax, 0.42, 0.55), s = x < 0 ? 'V' : 'H';
    w['axel' + s] = vinge * (1 - hand); w['hand' + s] = vinge * hand;
    const rest = 1 - vinge;
    const huvud = rest * ss(y, 0.05, 0.13); w.huvud = huvud;
    const svans = (rest - huvud) * ss(-z, 0.2, 0.3) * (1 - ss(y, -0.25, -0.15)); w.svans = svans;
    const ben = (rest - huvud - svans) * ss(-y, 0.4, 0.48), fot = ben * ss(-y, 0.51, 0.55);
    w['ben' + s] = ben - fot; w['fot' + s] = fot;
    w.kropp = Math.max(0, 1 - Object.values(w).reduce((a, b) => a + b, 0));
    return w;
  }
  const HUVUD_V = new Float32Array(NV);
  { // rätar huvudet: Meshy vred det ca 20° åt −x (näbbspetsen vid x −0,17). Vrids runt halsen med huvudvikten, så halsen böjs mjukt
    const RAK = 0.36, piv = new THREE.Vector3(...RIGG.huvud), v = new THREE.Vector3(), n = new THREE.Vector3(), qq = new THREE.Quaternion(), yax = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < NV; i++) {
      v.fromBufferAttribute(P, i); const h = vikter(v.x, v.y, v.z).huvud; HUVUD_V[i] = h; if (!h) continue;
      qq.setFromAxisAngle(yax, RAK * h);
      v.sub(piv).applyQuaternion(qq).add(piv); P.setXYZ(i, v.x, v.y, v.z);
      n.fromBufferAttribute(N, i).applyQuaternion(qq); N.setXYZ(i, n.x, n.y, n.z);
    }
  }
  // vikter till skinIndex/skinWeight (de fyra största)
  const si = new Uint16Array(NV * 4), sw = new Float32Array(NV * 4), v3 = new THREE.Vector3();
  for (let i = 0; i < NV; i++) {
    v3.fromBufferAttribute(P, i);
    const lista = Object.entries(vikter(v3.x, v3.y, v3.z)).filter(([, a]) => a > 1e-4).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = lista.reduce((a, [, b]) => a + b, 0);
    lista.forEach(([n, a], k) => { si[i * 4 + k] = IDX[n]; sw[i * 4 + k] = a / sum; });
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));

  // benen: kropp är roten, handen sitter på axeln
  const BEN = {};
  for (const n of NAMN) { BEN[n] = new THREE.Bone(); BEN[n].name = n; }
  const FORALDER = { huvud: 'kropp', axelV: 'kropp', handV: 'axelV', axelH: 'kropp', handH: 'axelH', benV: 'kropp', benH: 'kropp', svans: 'kropp', fotV: 'benV', fotH: 'benH' };
  for (const n of NAMN) {
    const p = new THREE.Vector3(...RIGG[n]);
    if (FORALDER[n]) { p.sub(new THREE.Vector3(...RIGG[FORALDER[n]])); BEN[FORALDER[n]].add(BEN[n]); }
    BEN[n].position.copy(p);
  }
  const skelett = new THREE.Skeleton(NAMN.map(n => BEN[n]));
  // Meshy målade ett öga på näbbens vänstra sida trots ansiktslös bild: bortmålat i flygodla-tex.png (20/12)
  const TEX = await new THREE.TextureLoader().loadAsync(bas + 'flygodla-tex.png');
  TEX.flipY = false; TEX.colorSpace = THREE.SRGBColorSpace;
  const mat = kroppMat(TEX, geo);
  const kropp = new THREE.SkinnedMesh(geo, mat);
  kropp.add(BEN.kropp); kropp.bind(skelett);
  { // konturskalet: mjuka normaler utan sömmar, samma skelett
    const g = new THREE.BufferGeometry(); for (const a of ['position', 'skinIndex', 'skinWeight']) g.setAttribute(a, geo.attributes[a]); g.setIndex(geo.index);
    const slat = mergeVertices(g, 1e-4); slat.computeVertexNormals();
    const skal = new THREE.SkinnedMesh(slat, konturMat()); skal.bind(skelett, kropp.bindMatrix); kropp.add(skal);
  }
  const hel = new THREE.Group(); hel.add(kropp);
  hel.updateMatrixWorld(true);
  const vrid = (n, x, y, z) => BEN[n].quaternion.setFromEuler(new THREE.Euler(x, y, z));
  const nollst = () => { for (const n of NAMN) BEN[n].quaternion.identity(); hel.position.set(0, 0, 0); hel.rotation.set(0, 0, 0); };

  // ---- 2D-ansiktet (som triceratopsen): punkter med strålar i vy 0, speglade i huvudets mittplan, fästa på huvudbenet ----
  const kam = new THREE.PerspectiveCamera(28, 16 / 9, 0.1, 50);   // vy 0: upprätt, huvudet i trekvart; ansiktspunkterna i pixlar 1920×1080
  kam.position.set(-2.7, 0.7, 2.7); kam.lookAt(0, 0.05, 0); kam.updateMatrixWorld();
  const MITTX = RIGG.huvud[0];
  const spegla = (p, n, sp) => { p.x = MITTX + (p.x - MITTX) * sp; n.x *= sp; };
  const ray = new THREE.Raycaster();
  function trff(x, y) { ray.setFromCamera(new THREE.Vector2(x / 960 - 1, 1 - y / 540), kam); const h = ray.intersectObject(kropp, false)[0]; if (!h) return null;
    return [h.point, h.face.normal.clone().transformDirection(kropp.matrixWorld).normalize(), h.uv]; }
  // Ögonen är dekaler projicerade på huvudets yta (DecalGeometry), inte platta skivor: en platt skiva på det runda huvudet
  // sjunker in i huden i kanterna och klipps (Sanna 20/12: "eyes clipped too"). Ögat ritas i en canvas: svart oval + två högdagrar.
  const SIDOR = [];   // munnar, kinder och näsborrar: tonas bort när de vänder sig från kameran (annars en flisa i huvudets kant, 20/12)
  const sida = (d, p, n) => { d.userData.p = BEN.huvud.worldToLocal(p.clone()); d.userData.n = n.clone().transformDirection(BEN.huvud.matrixWorld.clone().invert()).normalize(); SIDOR.push(d); };
  const OGONSKUGGA = { bredd: 1.3, hojd: 0.5, ned: 0.7, opacitet: 0.45, morkare: 0.2, mattnad: 0.1 };
  // Skuggan är huden i skugga (Sanna 20/12: "make shadows more tonal"): hudens egen färg vid ögat ur texturen, samma kulör,
  // ca 20 % lägre ljushet och lite mer mättad, inte munnens färg.
  function hudFarg(uv) {
    const img = TEX.image, c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const px = Math.round(uv.x * img.width), py = Math.round(uv.y * img.height), d = x.getImageData(px - 6, py - 6, 13, 13).data;   // flipY = false: v nedåt
    let r = 0, g = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    const S = THREE.SRGBColorSpace, col = new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, S), hsl = {}; col.getHSL(hsl, S);
    OGONSKUGGA.hud = '#' + col.getHexString(S);
    col.setHSL(hsl.h, Math.min(1, hsl.s * (1 + OGONSKUGGA.mattnad)), hsl.l * (1 - OGONSKUGGA.morkare), S); return '#' + col.getHexString(S);
  }
  // Skuggans material: tonas ut där huden vänder sig från kameran, så att den aldrig skärs av vid huvudets kontur (bara synlig på huden)
  const skuggMat = map => new THREE.ShaderMaterial({ uniforms: { map: { value: map } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5,
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vec4 c = texture2D(map, vUv); float k = smoothstep(0.08, 0.4, dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(c.rgb, c.a * k); \n#include <colorspace_fragment>\n }' });
  const OGONEN = [], OGA_R = [0.055 * ogonSkala, 0.068 * ogonSkala], RUTA = 0.16;   // ovalens radier och dekalens sida, i dinons mått (skalas med SK)
  const ogaTex = (() => { const cache = {}; return (b, glad = 0, stor = 1) => {
    const k = b > 0.7 ? 1 : b > 0.3 ? 0.5 : 0.08, nyckel = glad > 0.5 ? 'glad' : stor > 1.05 ? 'stor' : k; if (cache[nyckel]) return cache[nyckel];
    const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), s = N / RUTA;
    if (nyckel === 'glad') {   // glada ögon: en böjd båge uppåt, som ett leende ögonlock (uttrycken, Sanna 20/12)
      x.strokeStyle = '#1d1416'; x.lineCap = 'round'; x.lineWidth = 0.02 * s; x.beginPath(); x.arc(N / 2, N / 2 + 0.03 * s, 0.045 * s, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return cache[nyckel] = t; }
    if (nyckel === 'stor') { x.translate(N / 2, N / 2); x.scale(1.12, 1.12); x.translate(-N / 2, -N / 2); }   // förvånad: lite större ögon
    x.fillStyle = '#1d1416'; x.beginPath(); x.ellipse(N / 2, N / 2, OGA_R[0] * s, OGA_R[1] * k * s, 0, 0, 2 * Math.PI); x.fill();
    if (k > 0.4) { x.fillStyle = '#fff';
      x.beginPath(); x.arc(N / 2 + 0.016 * ogonSkala * s, N / 2 - 0.024 * ogonSkala * k * s, 0.018 * ogonSkala * s, 0, 2 * Math.PI); x.fill();
      x.beginPath(); x.arc(N / 2 - 0.014 * ogonSkala * s, N / 2 + 0.022 * ogonSkala * k * s, 0.008 * ogonSkala * s, 0, 2 * Math.PI); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return cache[k] = t; }; })();
  function blinka(d, b, glad = 0, stor = 1) { d.material.map = ogaTex(b, glad, stor); }
  const SK = 1 * 0.62;   // flygödlans huvud är litet mot dinons (modellen 1,17 hög, vingarna 1,9)
  const riktare = new THREE.Object3D();
  for (const [x, y] of [[1000, 395]]) {   // ögat (godkänt 20/12)
    const h = trff(x, y); if (!h) { console.error('inget öga vid', x, y); continue; }
    for (const sp of [1, -1]) {
      const p = h[0].clone(), n = h[1].clone(); spegla(p, n, sp);
      riktare.position.copy(p); riktare.lookAt(p.clone().add(n));
      const g = new DecalGeometry(kropp, p, riktare.rotation.clone(), new THREE.Vector3(RUTA * SK, RUTA * SK, 0.08));
      const d = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: ogaTex(1), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
      d.renderOrder = 2; hel.add(d); BEN.huvud.attach(d); OGONEN.push(d);
      { // mjuk skugga under ögat (alla DA-1-figurer, 20/12): suddig oval 1,3 × ögats bredd, 0,5 × höjden, mitten 0,7 × höjden under ögats mitt,
        // munnens färg, 0,22. Hud, inte öga: ligger kvar när ögat blinkar eller blir en båge, under ögat (renderOrder 1), döljs med ögat.
        const B = 2 * OGA_R[0] * SK, Hh = 2 * OGA_R[1] * SK, SIDA2 = 3 * RUTA * SK, N2 = 256, c = document.createElement('canvas'); c.width = c.height = N2;   // rutan rymmer hela suddet, inget kapas
        const farg = OGONSKUGGA.farg ??= hudFarg(h[2]);
        const x = c.getContext('2d'), k = N2 / SIDA2; x.filter = `blur(${0.2 * Hh * k}px)`; x.fillStyle = farg;
        x.globalAlpha = OGONSKUGGA.opacitet; x.beginPath(); x.ellipse(N2 / 2, N2 / 2 + OGONSKUGGA.ned * Hh * k, OGONSKUGGA.bredd * B / 2 * k, OGONSKUGGA.hojd * Hh / 2 * k, 0, 0, 2 * Math.PI); x.fill();
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const sk = new THREE.Mesh(new DecalGeometry(kropp, p, riktare.rotation.clone(), new THREE.Vector3(SIDA2, SIDA2, 0.1)), skuggMat(t));
        sk.renderOrder = 1; hel.add(sk); BEN.huvud.attach(sk); d.userData.skugga = sk;
      }
      d.userData.p = BEN.huvud.worldToLocal(p.clone()); d.userData.n = n.clone().transformDirection(BEN.huvud.matrixWorld.clone().invert());
    }
  }
  // Munnens uttryck (Sanna 20/12: "try animate expressions"): le = hur mycket mungipan (bakre änden, vid kinden) går upp,
  // oppen = munnen öppnas nedåt i mitten (skratt), o = en liten rund mun mitt på strecket (förvånad). Ritas om i canvasen.
  const MUNNAR = [];
  function ritaMun(m, { le = 0, oppen = 0, o = 0, fran = 0 } = {}) {   // fran: hoppa över så stor del av strecket vid kinden (kortare, mindre leende mun)
    const { c, sk, NC, R } = m, tät = fran ? m.tät.slice(Math.round(fran * (m.tät.length - 1))) : m.tät, x = c.getContext('2d'), farg = '#5a2a1a';
    x.clearRect(0, 0, NC, NC); x.save(); x.translate(NC / 2, NC / 2); x.scale(sk, -sk);
    const L = tät.length - 1, pt = (i, ned = 0) => { const u = i / L; return [tät[i].x, tät[i].y + le * 0.018 * (1 - u) ** 2 - ned * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.8]; };
    const ow = 1 - o;
    if (oppen > 0.02) {   // öppen mun: mörk fylld form mellan överläppen och en båge nedåt, en rosa tunga i botten
      x.fillStyle = '#4a1e16'; x.beginPath(); for (let i = 0; i <= L; i++) x.lineTo(...pt(i)); for (let i = L; i >= 0; i--) x.lineTo(...pt(i, oppen * 0.03)); x.closePath(); x.fill();
      x.save(); x.clip(); x.fillStyle = '#e07a7a'; x.beginPath(); const [tx, ty] = pt(Math.round(L * 0.5), oppen * 0.03); x.ellipse(tx, ty, 0.025, 0.012 * oppen + 0.004, 0, 0, 2 * Math.PI); x.fill(); x.restore();
    }
    x.strokeStyle = farg; x.lineCap = 'round';
    for (let i = 0; i < L; i++) {   // strecket smalnar av mot ändarna; i ett förvånat uttryck krymper det mot mitten
      const u = (i + 0.5) / L; if (Math.abs(u - 0.5) > 0.5 * ow + 0.001) continue;
      x.lineWidth = 2 * R * (0.45 + 0.55 * Math.sin(Math.PI * u) ** 0.5);
      x.beginPath(); x.moveTo(...pt(i)); x.lineTo(...pt(i + 1)); x.stroke();
    }
    if (o > 0.02) { const [mx, my] = pt(Math.round(L * 0.5)); x.fillStyle = '#4a1e16'; x.lineWidth = 2 * R; x.beginPath(); x.ellipse(mx, my - 0.006 * o, 0.012 * o, 0.016 * o, 0, 0, 2 * Math.PI); x.fill(); x.stroke(); }
    x.restore(); if (m.tex) m.tex.needsUpdate = true;
  }
  { // ett leende på var sida av näbben (näbben är för smal för en båge runt spetsen): punkterna på den nära sidan, den bortre speglad
    // Kurvan samplas tätt och varje punkt läggs på huden med en stråle längs ytans normal (annars skär kurvan in under kinden
    // och munnen syns bara i bitar, Sanna 20/12: "mouth dont show fully"), sedan MUNUT utåt så att röret ligger helt utanför huden
    const MUNUT = 0.006, kontroll = [[955, 438], [970, 460], [1000, 477], [1045, 489], [1090, 497], [1130, 503], [1150, 507]].map(([x, y]) => trff(x, y)).filter(Boolean);
    const stråle = new THREE.Raycaster();
    for (const sp of [1, -1]) {
      const ctl = kontroll.map(([p, n]) => { p = p.clone(); n = n.clone(); spegla(p, n, sp); return [p, n]; });
      const grov = new THREE.CatmullRomCurve3(ctl.map(([p]) => p)), pts = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40, f = u * (ctl.length - 1), k = Math.min(Math.floor(f), ctl.length - 2);
        const n = ctl[k][1].clone().lerp(ctl[k + 1][1], f - k).normalize(), p = grov.getPoint(u);
        stråle.set(p.clone().addScaledVector(n, 0.05), n.clone().negate());
        const h = stråle.intersectObject(kropp, false)[0];
        pts.push(h ? h.point.clone().addScaledVector(h.face.normal.clone().transformDirection(kropp.matrixWorld).normalize(), MUNUT) : p.addScaledVector(n, MUNUT));
      }
      for (let pass = 0; pass < 3; pass++) for (let i = 1; i < pts.length - 1; i++) pts[i] = pts[i - 1].clone().add(pts[i].clone().multiplyScalar(2)).add(pts[i + 1]).multiplyScalar(0.25);   // jämnar ut knyckar (tre pass [1 2 1], som dinons mun)
      // Munnen är en dekal på huden, som ögonen (Sanna 20/12: "munnen försvinner fortfarande mot mitten"): ett rör ovanpå huden
      // tunnades ut i mitten där huden buktar mot kameran, mest i 960 px-förhandsvisningarna. Strecket ritas i en canvas i dekalens plan.
      const mittP = pts.reduce((a, v) => a.add(v), new THREE.Vector3()).multiplyScalar(1 / pts.length);
      const mittN = ctl.reduce((a, [, n]) => a.add(n), new THREE.Vector3()).normalize();
      riktare.position.copy(mittP); riktare.lookAt(mittP.clone().add(mittN)); riktare.updateMatrixWorld(true);
      const lok = pts.map(v => riktare.worldToLocal(v.clone()));
      const SIDA = 2.4 * Math.max(...lok.map(v => Math.max(Math.abs(v.x), Math.abs(v.y)))) + 0.03, R = 0.0045 * 1;
      const NC = 512, c = document.createElement('canvas'); c.width = c.height = NC; const sk = NC / SIDA;
      const tät = new THREE.CatmullRomCurve3(lok).getPoints(120);
      MUNNAR.push({ c, sk, NC, tät, R });
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const mun = new THREE.Mesh(new DecalGeometry(kropp, mittP, riktare.rotation.clone(), new THREE.Vector3(SIDA, SIDA, 0.12)),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
      mun.renderOrder = 2; hel.add(mun); sida(mun, mittP, mittN); BEN.huvud.attach(mun); MUNNAR.at(-1).tex = tex; ritaMun(MUNNAR.at(-1));
    }
  }
  // Kinder och näsborrar är dekaler på huden, som ögonen och munnen (Sanna 20/12: "all should have nose and clean face lines"):
  // en platt skiva sjunker in i den runda kinden i kanten och klipps.
  function rundTex(farg, hard) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 62); gr.addColorStop(0, farg); gr.addColorStop(hard, farg); gr.addColorStop(1, farg.replace(/[\d.]+\)$/, '0)'));
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function dekaler(lista, tex, [bx, by], fel) {
    for (const [x0, y0, rr = 1] of lista) {
      const h = trff(x0, y0); if (!h) { console.error(fel, x0, y0); continue; }
      for (const sp of [1, -1]) {
        const p = h[0].clone(), n = h[1].clone(); spegla(p, n, sp);
        riktare.position.copy(p); riktare.lookAt(p.clone().add(n));
        const d = new THREE.Mesh(new DecalGeometry(kropp, p, riktare.rotation.clone(), new THREE.Vector3(2 * bx * rr, 2 * by * rr, 0.06)),
          new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
        d.renderOrder = 1; hel.add(d); sida(d, p, n); BEN.huvud.attach(d);
      }
    }
  }
  dekaler([[955, 448]], rundTex('rgba(255,110,120,0.5)', 0.15), [0.045, 0.033], 'ingen kind vid');
  // näsborrarna: två små mörka ovaler uppe på näbben nära spetsen, i munnens färg (som stegosaurusens)
  dekaler([[1100, 462]], rundTex('rgba(90,42,26,0.92)', 0.55), [0.011, 0.008], 'ingen näsborre vid');

  const ogon = (b, glad = 0, stor = 1) => OGONEN.forEach(d => blinka(d, b, glad, stor));
  const mun = E => { for (const m of MUNNAR) ritaMun(m, E); };
  // ett öga som vänder sig bort från kameran döljs, annars syns en flisa av det i huvudets kant (flygvyn, 20/12)
  function syns(kam) { hel.updateWorldMatrix(true, true); for (const d of OGONEN) {
    const p = d.userData.p.clone().applyMatrix4(BEN.huvud.matrixWorld), n = d.userData.n.clone().transformDirection(BEN.huvud.matrixWorld);
    d.visible = n.dot(kam.position.clone().sub(p).normalize()) > 0.2; if (d.userData.skugga) d.userData.skugga.visible = d.visible; }
    for (const d of SIDOR) { const p = d.userData.p.clone().applyMatrix4(BEN.huvud.matrixWorld), n = d.userData.n.clone().transformDirection(BEN.huvud.matrixWorld);
      const a = ss(n.dot(kam.position.clone().sub(p).normalize()), 0.12, 0.32); d.material.opacity = a; d.visible = a > 0.01; } }

  // ---- poserna ----
  // Flyg: kroppen lutas framåt (luta runt x: huvudet framåt, ryggen upp), huvudet böjs tillbaka (nick) så näbben pekar framåt.
  // Vingarna slår runt kroppens längdaxel (y i modellen): upp = mot ryggen (−z).
  function vingar(vinkel, hand, ned = 0, handned = 0) {   // vinkel > 0 lyfter vingen (mot ryggen), hand böjer handen; ned fäller vingen nedåt längs sidan (på marken)
    vrid('axelV', 0, -vinkel, ned); vrid('axelH', 0, vinkel, -ned);
    vrid('handV', 0, -hand, handned); vrid('handH', 0, hand, -handned);
  }
  function flygpose({ luta = 0.9, nick = -0.6, vinge = 0.1, hand = 0.05 } = {}) {
    nollst(); hel.rotation.order = 'YXZ'; hel.rotation.set(luta, 0, 0); vrid('huvud', nick, 0, 0); vrid('benV', 0.5, 0, 0); vrid('benH', 0.5, 0, 0);
    vingar(vinge, hand);
  }
  // vikta vingar på marken: fällda nedåt NED, handen bakåt mot ryggen och nedåt, så spetsarna går fria från marken
  const VIK = [0.5, 0.9, 0.45, 0.8];
  // på marken: benen raka under kroppen (vrids tillbaka lika mycket som kroppen lutar), tassarna vinklade fram och platta mot marken (FOT)
  const FOT = -1.1;
  function markpose({ luta = 0.22 } = {}) { nollst(); hel.rotation.order = 'YXZ'; hel.rotation.set(luta, 0, 0); vingar(VIK[0], VIK[1], VIK[2], VIK[3]);
    for (const s of ['V', 'H']) { vrid('ben' + s, -luta, 0, 0); vrid('fot' + s, FOT, 0, 0); } }
  let MARK_Y = 0;
  { // hur högt kroppen står när fötterna nuddar marken: de lägsta fotpunkterna i markposen
    markpose(); hel.updateMatrixWorld(true); kropp.skeleton.update();
    const sw = geo.attributes.skinWeight, si = geo.attributes.skinIndex, v = new THREE.Vector3(); let min = 9;
    for (let i = 0; i < NV; i += 3) { let ben = 0; for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === IDX.fotV || si.getComponent(i, k) === IDX.fotH) ben += sw.getComponent(i, k);
      if (ben < 0.5) continue; v.fromBufferAttribute(P, i); kropp.applyBoneTransform(i, v); v.applyMatrix4(kropp.matrixWorld); min = Math.min(min, v.y); }
    MARK_Y = -min;
  }
  nollst();

  return { hel, kropp, BEN, RIGG, geo, TEX, nollst, vrid, vingar, flygpose, markpose, MARK_Y, mun, ogon, syns };
}
