// Den långa dalen i lager (dal.html): Dinoland 1:s egen äng, sol och kritgräs i 3D, och målade kort på olika avstånd. Körs sist i bas.html:s modul. Kräver &kritig&ljus, som Dinoland 1.
// Tre band (Sanna 24/12: "a mix with some hills and cave and other assets and straigh horisont in far back and straight area for dinos towalk on"):
// rak horisont långt bort (0,45), låga kullar i grupper i mellanplanet (9–12 m bakom dinorna, öppet emellan) och en plan remsa där dinorna går. Den helt raka versionen: v3-prov/.
// Kameran går i sidled (z) och tittar vågrätt; allt på ängen ligger på sin plats i meter, så att nära saker glider fort och horisonten långsamt av sig självt.
// dal.json: en rad per stillbild { kam: kamerans z, rosa, lilla: { z från kamerans mitt, rot, nick, vand } }. ?gang: båda går åt höger och kameran följer med.
{ const PI = Math.PI, LS = 0.84, L = LILLA, w = new THREE.Vector3(), TL = new THREE.TextureLoader(), D3 = '../platser/langa-dalen/v3-lager/';
  const HOR = 0.449, FOT = 0.87, PPM = 210, KD = 540 / Math.tan(15 * RG) / PPM;   // horisonten och fötterna i andel av höjden, bildpunkter per meter vid dinorna (1080), kamerans avstånd
  const las = async f => { const t = await TL.loadAsync(f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
  L.S *= LS; for (const n in L.FOT0) L.FOT0[n].multiplyScalar(LS); L.skugga.scale.setScalar(LS);
  // allt som hör till avsnitt 1:s plats göms: palmen, stenarna och deras skuggor. Ängen, himlens fond och solens skugga är kvar
  for (const k of [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), TROLL?.grupp]) if (k) k.visible = false;
  const SKUGGYTA = scen.children.find(o => o.material instanceof THREE.ShadowMaterial), POL = scen.children.find(o => o.isMesh && o.geometry.parameters?.width === 22);
  for (const o of scen.children) if (o.isSprite || (o.isMesh && ![skuggaF, L.skugga, SKUGGYTA, POL, mark, FOND].includes(o))) o.visible = false;
  const alla = k => [...Array(k.geometry.attributes.position.count).keys()].filter(i => i % 3 === 0), RI = alla(kropp);
  const lagst = () => { kropp.skeleton.update(); let m = 99; for (const i of RI) { kropp.getVertexPosition(i, w); m = Math.min(m, w.applyMatrix4(kropp.matrixWorld).y); } return m; };
  const klipp = (gang, k = 1) => { const n = KLIPP.ben.root_y.length, x = gang * n, i = Math.floor(x) % n, j = (i + 1) % n, u = x - Math.floor(x); for (const [b, qs] of Object.entries(KLIPP.ben)) if (b !== 'root_y' && BEN[b]) BEN[b].quaternion.copy(VILA[b]).slerp(new THREE.Quaternion(...qs[i]).slerp(new THREE.Quaternion(...qs[j]), u), k); };
  function rosa({ z = 0, x = 0, y = 0, rot = 0, nick = 0, vand = 0, lut = 0, gang = null }) {   // poserna platt på marken först, sedan lutas kroppen kring fötternas mitt
    vila(); hel.visible = skuggaF.visible = true; hel.rotation.order = 'YXZ'; hel.rotation.set(0, rot, 0); if (gang !== null) klipp(gang); DEL(nick, 38 - vand, 0); const fram = Math.cos(rot) < 0 ? -1 : 1;
    hel.position.set(x, 0, z); hel.updateMatrixWorld(true); hel.position.y -= lagst() - KANT; hel.rotation.x = -lut * fram * RG; hel.position.y += y; hel.updateMatrixWorld(true);
    skuggaF.position.set(x, y + 0.004, z); skuggaF.rotation.set(-PI / 2 - lut * RG, 0, 0); }
  function lilla({ z = 0, x = 0, y = 0, rot = 0, nick = 0, vand = 0, lut = 0, svans = 4, gang = null, steg = 0.18 }) {   // fötternas mål ligger på slänten (benens IK)
    for (const n in L.B) L.B[n].quaternion.copy(L.V[n]); L.grp.visible = L.skugga.visible = true; const fram = Math.cos(rot) < 0 ? -1 : 1, t = Math.tan(lut * RG);
    L.grp.rotation.order = 'YXZ'; L.grp.rotation.set(-lut * fram * RG, rot, 0); L.grp.scale.setScalar(LS); L.grp.position.set(x, y, z); L.grp.updateMatrixWorld(true);
    lillaIK((f, p) => { const F = L.FOT0[f], c = gang === null ? null : (gang + p) % 1, sl = 0.55 * steg, dz = c === null ? 0 : c < 0.55 ? sl / 2 - steg * c : -sl / 2 + sl * mjukk((c - 0.55) / 0.45), ly = c === null || c < 0.55 ? 0 : 0.032 * Math.sin(PI * (c - 0.55) / 0.45);
      const m = new THREE.Vector3(F.x, 0, F.z + dz).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot); return m.add(new THREE.Vector3(x, y + F.y + ly + m.z * t, z)); }, () => lut * fram * RG);
    vridL('neck_01', 0.5 * nick * RG, 0.4 * vand * RG, 0); vridL('neck1', 0.5 * nick * RG, 0.6 * vand * RG, 0); for (const n of ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05']) vridL(n, svans * RG, 0, 0); L.grp.updateMatrixWorld(true); if (!lut) lillaSula(y);
    L.skugga.position.set(x, y + 0.004, z); L.skugga.rotation.set(-PI / 2 - lut * RG, 0, 0); }
  // solens skugga gör jobbet, som i Dinoland 1; under kroppen bara en liten mjuk fläck där fötterna står
  const flack = (a, k = 1) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64 * k); gr.addColorStop(0, `rgba(58,66,24,${a})`); gr.addColorStop(0.5, `rgba(58,66,24,${a * 0.6})`); gr.addColorStop(1, 'rgba(58,66,24,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  for (const m of [skuggaF, L.skugga]) { m.material.map = flack(0.36, 0.78); m.material.needsUpdate = true; m.renderOrder = 6; }
  // vinden (Sanna 24/12: "a bit animation in trees", "like slight wind rustle"): kronan gungar långsamt och bladen prasslar svagt; stammens fot står still. Pustarna drar från vänster till höger
  const VIND = { value: 0 }, VATTEN = { value: 0 };
  const blas = (mat, { z0, bred, hojd, mask, fran = 0.35, styrka = 1 }) => { mat.customProgramCacheKey = () => `vind ${z0} ${bred} ${hojd}`;   /* annars delar alla träd den första bildens mått, och vinden försvinner */ mat.onBeforeCompile = sh => { sh.uniforms.uT = VIND; sh.uniforms.uM = { value: mask ?? null };
    sh.fragmentShader = `uniform float uT; ${mask ? 'uniform sampler2D uM;' : ''}\n` + sh.fragmentShader.replace('#include <map_fragment>', `
      vec2 m = vec2(${z0.toFixed(3)} + vMapUv.x * ${bred.toFixed(3)}, vMapUv.y * ${hojd.toFixed(3)});   // läget i meter
      float s = ${styrka.toFixed(3)} * ${mask ? 'texture2D(uM, vMapUv).r' : `smoothstep(${fran.toFixed(2)}, 1., vMapUv.y)`}, pust = .6 + .4 * sin(uT * .55 - m.x * .35);
      vec2 d = vec2((sin(uT * 1.15 - m.x * .5) * .06 + sin(uT * 3.6 - m.x * 5. + m.y * 7.) * .014) * pust, sin(uT * 3.1 + m.x * 6. + m.y * 5.) * .014 * pust) * s;
      diffuseColor *= texture2D(map, vMapUv - d / vec2(${bred.toFixed(3)}, ${hojd.toFixed(3)}));`); }; };
  // vattnet: de målade ljusa strecken glider sakta och tonar in och ut, svagt ("the water will need to be animated subtle")
  const glittra = mat => { mat.onBeforeCompile = sh => { sh.uniforms.uT = VIND; sh.fragmentShader = 'uniform float uT;\nfloat vat(vec4 c) { return smoothstep(.02, .12, c.b - c.r) * c.a; }\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec4 c = texture2D(map, vMapUv); float v0 = vat(c);
      for (int i = 0; i < 2; i++) { float u = fract(uT / 6. + float(i) * .5); vec4 e = texture2D(map, vMapUv + vec2(.07 * (.5 - u), i == 0 ? .035 : -.04)); float a = .8 * pow(sin(3.14159 * u), 2.) * v0 * vat(e); c.rgb = mix(c.rgb, max(c.rgb, e.rgb), a); }
      diffuseColor *= c;`); }; };
  const ordn = x => 5 - 0.2 * x;   // bakom dinorna (10, 11), längst bort först
  const kort = async (fil, z, x, hojd, { vind = false, mask = null, vatten = false, skugga = 0, ank = 0 } = {}) => { const t = await las(fil), b = hojd * t.image.width / t.image.height, mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, fog: false });
    if (vind || mask) blas(mat, { z0: z - b / 2, bred: b, hojd, mask, styrka: mask ? 1.4 : 1 }); if (vatten) glittra(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(b, hojd), mat); m.rotation.y = -PI / 2; m.position.set(x, hojd / 2 - ank * hojd, z); m.renderOrder = ordn(x); scen.add(m);
    if (skugga) { const s = new THREE.Mesh(new THREE.PlaneGeometry(b * skugga, b * skugga * 0.45), new THREE.MeshBasicMaterial({ map: flack(0.34), transparent: true, depthTest: false, depthWrite: false })); s.rotation.set(-PI / 2, 0, -PI / 2); s.position.set(x, 0.002, z); s.renderOrder = 0.5; scen.add(s); } return b; };
  // himlen (utan kullar) på Dinoland 1:s fond, och horisontbandet på 60 m: nederkanten i ögonhöjd = ängens horisont
  FOND.material.map = await las(D3 + 'himmel.jpg'); FOND.material.needsUpdate = true;
  const BJ = await (await fetch(D3 + 'band.json')).json(), BD = 60, BM = 2 * BD * Math.tan(15 * RG) * 16 / 9 / BJ.bild, BB = BJ.w * BM, BH = BJ.h * BM, bandMat = new THREE.MeshBasicMaterial({ map: await las(D3 + 'band.png'), transparent: true, depthTest: false, depthWrite: false, fog: false });
  blas(bandMat, { z0: 0, bred: BB, hojd: BH, mask: await TL.loadAsync(D3 + 'band-vind.png'), styrka: 3 });
  const BAND = new THREE.Mesh(new THREE.PlaneGeometry(BB, BH), bandMat); BAND.rotation.y = -PI / 2; BAND.renderOrder = -0.5; scen.add(BAND);
  // en sak per bildbredd (9 m), långt ifrån varandra: skogskanten, fruktpalmen ur Dinoland 1, dammen, grottan
  const SAKER = [];
  const sak = async (z, x, ...a) => SAKER.push([z, x, await kort(a[0], z, x, a[1], a[2])]);
  // mellanplanet: kullgrupperna [bild, mitt z, avstånd x, höjd]. Foten tonar ut i ängen och får kritgräs framför sig
  const KULLAR = [['kulle-skog', -4, 12, 4.4], ['kulle-damm', 16, 13, 2.7], ['kulle-grotta', 28, 9.5, 3.9], ['kulle-sten', 46.5, 12, 4.0]], KB = [];
  for (const [f, z, x, h] of KULLAR) { const t = await kort(D3 + f + '.png', z, x, h, { mask: await TL.loadAsync(D3 + f + '-vind.png'), ank: 0.02 }); KB.push([z, x, t]); SAKER.push([z, x, t]); }
  await sak(6, 1.7, 'kritig/palm.png', 3.8, { vind: true, skugga: 0.5 });
  await sak(14.2, 4, D3 + 'damm.png', 1.0, { vatten: true });
  // Jättarnas stig: stora fotspår som ligger platt på ängen, vänster och höger om en mjuk båge bort mot kullarna. Närmast kameran går de förbi dinorna
  const SPAR = await las(D3 + 'spar.png'), STIG = 36.8, stig = x => STIG + 1.6 * Math.sin(x * 0.16) + 0.1 * x;
  for (let i = 0; i < 6; i++) { const x = 3.3 + 4.4 * i, sida = i % 2 ? 1 : -1, m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 4.6)   /* utdraget i djupled, annars läses spåret som en pöl från så låg höjd */, new THREE.MeshBasicMaterial({ map: SPAR, transparent: true, depthTest: false, depthWrite: false, opacity: 1 - 0.08 * i }));
    m.rotation.set(-PI / 2, 0, -PI / 2);   /* alla pekar rakt bort: ett vridet, utdraget spår blir skevt */ m.position.set(x, 0.002, stig(x) + 0.95 * sida); m.renderOrder = 0.4; scen.add(m); SAKER.push([m.position.z, x, 1.8], [m.position.z, x - 1.6, 1.8], [m.position.z, x + 1.6, 1.8]); }
  // kritgräset ur Dinoland 1: glest och ojämnt över hela ängen, aldrig där dinorna går (x = 0), och några tuvor vid foten av varje sak
  const TUV = await Promise.all([1, 2, 3, 4, 5, 6].map(i => TL.loadAsync(`kritig/gras-${i}.png`))); TUV.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  const BLOM = await Promise.all([1, 2, 3, 4].map(i => las(D3 + `blomma-${i}.png`)));
  const tuva = (t, z, x, h) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: x < 0, fog: false })); m.scale.set(h * t.image.width / t.image.height, h, 1); m.center.set(0.5, 0.04); m.position.set(x, 0, z); m.renderOrder = x < 0 ? 12 - 0.1 * x : ordn(x) + 0.05; scen.add(m); };
  { let fr = 29; const sl = () => (fr = (fr * 16807) % 2147483647) / 2147483647;
    for (let i = 0, n = 0; n < 100 && i < 800; i++) { const x = -2.6 + 13 * sl(), z = -14 + 62 * sl(); if (Math.abs(x) < 0.9 || SAKER.some(([sz, sx, b]) => Math.abs(x - sx) < 1.2 && Math.abs(z - sz) < b / 2 + 0.2)) continue; tuva(TUV[n++ % 6], z, x, (0.32 + 0.22 * sl()) * 150 / 220); }
    for (const [z, x, b] of KB) for (let i = 0; i < b * 1.1; i++) tuva(TUV[Math.floor(6 * sl())], z + b * (sl() - 0.5) * 0.94, x - 0.1 - 0.9 * sl() ** 2, 0.34 + 0.22 * sl());
    for (const [z, x, b] of [SAKER.find(k => k[1] === 1.7)]) for (const [u, d] of [[-0.5, -0.05], [-0.2, -0.18], [0.24, -0.12], [0.5, -0.04]]) tuva(TUV[Math.floor(6 * sl())], z + u * (b < 4 ? 0.9 : b), x + d, 0.24 + 0.08 * sl());
    // blommorna (Sanna 24/12: "maybe flower in grass"): en liten grupp per bildbredd, nedanför dinornas fötter
    for (const [i, z, x] of [[0, -1.8, -1.75], [1, 3.1, -1.6], [2, 8.9, -1.8], [3, 9.5, -1.55], [1, 17.6, -1.7], [0, 22.4, -1.65], [2, 28.3, -1.75], [0, 40.2, -1.7]]) tuva(BLOM[i], z, x, 0.36); }
  const DAL = LAGEN, GANG = q.has('gang') && { fran: 0.6, tid: 20 };
  const gangLage = t => ({ kam: GANG.fran + KLIPP_FART * t, rosa: { z: 1.2, gang: t / KLIPP_TID % 1, nick: 3 * Math.sin(2 * PI * t / KLIPP_TID) }, lilla: { z: -1.5, gang: t / 0.62 % 1, steg: KLIPP_FART * 0.62 } });
  window.DURATION = GANG ? GANG.tid : DAL.length;
  window.seek = async tt => { const S = GANG ? gangLage(tt) : DAL[Math.min(DAL.length - 1, Math.round(tt))], kz = S.kam, ky = (FOT - HOR) * 1080 / PPM; VIND.value = tt;
    // kameran tittar vågrätt ur ögonhöjd; bilden flyttas i höjdled (inte lutas), så att raka stammar förblir raka och horisonten hamnar på HOR
    kam.position.set(-KD, ky, kz); kam.lookAt(1, ky, kz); kam.setViewOffset(W, H, 0, (0.5 - HOR) * H, W, H); kam.updateMatrixWorld();
    FOND.visible = mark.visible = true; FOND.position.set(150 - KD, ky, kz); FOND.lookAt(kam.position); BAND.position.set(BD - KD, ky + BH / 2, BB / 2 - 38); if (POL) POL.position.z = kz - 1.5;
    for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = BLINK_L = BARL = 0; Object.assign(window, { BAR: 0, BAR_KLASE: 0, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0 });
    hel.visible = skuggaF.visible = L.grp.visible = L.skugga.visible = false; UT.leende = UTL.leende = 0.7; if (S.rosa) rosa({ ...S.rosa, z: kz + S.rosa.z }); if (S.lilla) lilla({ ...S.lilla, z: kz + S.lilla.z });
    sol.position.copy(hel.position).setY(0).add(SOL_OFF); sol.target.position.copy(hel.position).setY(0); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {};
    r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (S.rosa) ansikte(); if (S.lilla) ansikteLilla(); };
}
