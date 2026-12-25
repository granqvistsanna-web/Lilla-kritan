// Den långa dalen i lager (dal.html): Dinoland 1:s egen äng, sol och kritgräs i 3D, och målade kort på olika avstånd. Körs sist i bas.html:s modul. Kräver &kritig&ljus, som Dinoland 1.
// Tre band (Sanna 24/12: "a mix with some hills and cave and other assets and straigh horisont in far back and straight area for dinos towalk on"):
// rak horisont långt bort (0,45), landformer i mellanplanet (5–18 m bakom dinorna) och en plan remsa där dinorna går. Den helt raka versionen: v3-prov/.
// Varje plats är en egen sorts landskap, inte en kulle ("it just looks like bumps in land not varied landscapes"): skogsvägg, öppen äng, damm med fräkenvägg, klippa med grotta, två slänter med sandstig, låga stenar.
// Kameran går i sidled (z) och tittar vågrätt; allt på ängen ligger på sin plats i meter, så att nära saker glider fort och horisonten långsamt av sig självt.
// TVÅ LÄGEN. Finns LAGEN (dal.html) blir det stillbilder. Annars lägger ett avsnitt in filen före sin film.js och styr dalen med window.DALEN: README-dalen.md.
// dal.json: en rad per stillbild { kam: kamerans z, rosa, lilla: { z från kamerans mitt, rot, nick, vand } }. ?gang: båda går åt höger och kameran följer med.
{ const PI = Math.PI, LS = 0.84, L = LILLA, w = new THREE.Vector3(), TL = new THREE.TextureLoader(), D3 = '../platser/langa-dalen/v3-lager/';
  const HOR = 0.449, FOT = 0.87, PPM = 210, KD = 540 / Math.tan(15 * RG) / PPM;   // horisonten och fötterna i andel av höjden, bildpunkter per meter vid dinorna (1080), kamerans avstånd
  const las = async f => { const t = await TL.loadAsync(f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
  const STILL = typeof LAGEN !== 'undefined', DAL = new THREE.Group(); scen.add(DAL);   // allt som hör till dalen ligger i DAL, i dalens egna meter: flyttas som en enda sak
  if (STILL) { L.S *= LS; for (const n in L.FOT0) L.FOT0[n].multiplyScalar(LS); L.skugga.scale.setScalar(LS); }   // avsnitten krymper henne själva
  // allt som hör till avsnitt 1:s plats göms: palmen, stenarna och deras skuggor. Ängen, himlens fond och solens skugga är kvar
  if (STILL) for (const k of [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), TROLL?.grupp]) if (k) k.visible = false;
  const SKUGGYTA = scen.children.find(o => o.material instanceof THREE.ShadowMaterial), POL = scen.children.find(o => o.isMesh && o.geometry.parameters?.width === 22);
  for (const o of scen.children) if (o.isSprite || (STILL && o.isMesh && ![skuggaF, L.skugga, SKUGGYTA, POL, mark, FOND].includes(o))) o.visible = false;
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
  if (STILL) for (const m of [skuggaF, L.skugga]) { m.material.map = flack(0.36, 0.78); m.material.needsUpdate = true; m.renderOrder = 6; }
  // vinden (Sanna 24/12: "a bit animation in trees", "like slight wind rustle"): kronan gungar långsamt och bladen prasslar svagt; stammens fot står still. Pustarna drar från vänster till höger
  const VIND = { value: 0 }, VATTEN = { value: 0 }, VSTYRKA = { value: 1 };   // VSTYRKA: hur mycket växterna rör sig. 1 = som från början, ett avsnitt ändrar den med DALEN.vind(k)
  // PUTSEN (2026-12-24): varje del kan stängas av för jämförelse, t.ex. &utan=skugga,ljus,spegel
  const UTAN = new Set((q.get('utan') ?? '').split(',')), med = n => !UTAN.has(n) && !UTAN.has('allt');
  const blas = (mat, { z0, bred, hojd, mask, fran = 0.35, styrka = 1 }) => { mat.customProgramCacheKey = () => `vind ${z0} ${bred} ${hojd}`;   /* annars delar alla träd den första bildens mått, och vinden försvinner */ mat.onBeforeCompile = sh => { sh.uniforms.uT = VIND; sh.uniforms.uK = VSTYRKA; sh.uniforms.uM = { value: mask ?? null };
    sh.fragmentShader = `uniform float uT, uK; ${mask ? 'uniform sampler2D uM;' : ''}\n` + sh.fragmentShader.replace('#include <map_fragment>', `
      vec2 m = vec2(${z0.toFixed(3)} + vMapUv.x * ${bred.toFixed(3)}, vMapUv.y * ${hojd.toFixed(3)});   // läget i meter
      float s = ${styrka.toFixed(3)} * ${mask ? 'texture2D(uM, vMapUv).r' : `smoothstep(${fran.toFixed(2)}, 1., vMapUv.y)`}, pust = .6 + .4 * sin(uT * .55 - m.x * .35);
      float fin = min(uK, 1.);   // det korta prasslet växer inte med styrkan: då blir raka stjälkar krokiga. I stället prasslar hela stjälken
      vec2 d = vec2((sin(uT * 1.15 - m.x * .5) * .06 * uK + sin(uT * 2.6 - m.x * 2.) * .02 * max(uK - 1., 0.) + sin(uT * 3.6 - m.x * 5. + m.y * 7.) * .014 * fin) * pust, sin(uT * 3.1 + m.x * 6. + m.y * 5.) * .014 * fin * pust) * s;
      diffuseColor *= texture2D(map, vMapUv - d / vec2(${bred.toFixed(3)}, ${hojd.toFixed(3)}));`); }; };
  // vattnet: de målade ljusa strecken glider sakta och tonar in och ut, svagt ("the water will need to be animated subtle")
  const glittra = mat => { mat.onBeforeCompile = sh => { sh.uniforms.uT = VIND; sh.fragmentShader = 'uniform float uT;\nfloat vat(vec4 c) { return smoothstep(.02, .12, c.b - c.r) * c.a; }\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec4 c = texture2D(map, vMapUv); float v0 = vat(c);
      for (int i = 0; i < 2; i++) { float u = fract(uT / 6. + float(i) * .5); vec4 e = texture2D(map, vMapUv + vec2(.07 * (.5 - u), i == 0 ? .035 : -.04)); float a = .8 * pow(sin(3.14159 * u), 2.) * v0 * vat(e); c.rgb = mix(c.rgb, max(c.rgb, e.rgb), a); }
      diffuseColor *= c;`); }; };
  // putsat vatten: samma målade streck som glider, plus himlens rosa och persika i ytan, fräkenväggens spegling (räknad exakt ur kamerans läge, så att den glider rätt)
  // och korta ljusa glimtar som tänds och släcks en och en
  const vatten = (mat, sp, k) => { const [, sz, sx, sh] = k ?? [0, 0, 0, 1], sb = sp ? sh * sp.image.width / sp.image.height : 1;
    const uK = new THREE.Vector4(sz, sx, sh, sb); mat.userData.uK = uK; mat.customProgramCacheKey = () => `vatten ${!!sp}`; mat.onBeforeCompile = sh2 => { Object.assign(sh2.uniforms, { uT: VIND, uKam: { value: kam.position }, uS: { value: sp ?? null }, uK: { value: uK } });
      sh2.vertexShader = 'varying vec3 vV;\n' + sh2.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n vV = (modelMatrix * vec4(position, 1.)).xyz;');
      sh2.fragmentShader = `uniform float uT; uniform vec3 uKam; uniform sampler2D uS; uniform vec4 uK; varying vec3 vV;
        float vat(vec4 c) { return smoothstep(.02, .12, c.b - c.r) * c.a; }
        float sl(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float glimt(vec2 p, vec2 ruta) { vec2 g = p / ruta, i = floor(g), f = fract(g) - .5; float r = sl(i), u = fract(uT / 3.4 + r); f += vec2(sl(i + 7.) - .5, sl(i + 3.) - .5) * .5;
          return step(.52, sl(i + 11.)) * pow(sin(3.14159 * u), 6.) * smoothstep(1., .5, length(f / vec2(.30, .07 + .05 * sl(i + 5.)))); }\n` + sh2.fragmentShader.replace('#include <map_fragment>', `
        vec4 c = texture2D(map, vMapUv); float v0 = vat(c);
        for (int i = 0; i < 2; i++) { float u = fract(uT / 6. + float(i) * .5); vec4 e = texture2D(map, vMapUv + vec2(.07 * (.5 - u), i == 0 ? .035 : -.04)); float a = .8 * pow(sin(3.14159 * u), 2.) * v0 * vat(e); c.rgb = mix(c.rgb, max(c.rgb, e.rgb), a); }
        float d = vV.x - uKam.x;   // avståndet från kameran
        c.rgb = mix(c.rgb, mix(c.rgb * vec3(.62, .86, .96), vec3(.93, .72, .66), .22 * smoothstep(20., 40., d)), v0);   // djupare turkosblått nära, en aning av himlens persika längre bort (linjära färger)
        ${sp ? `{ float D = uK.y - uKam.x, h = uKam.y * (D - d) / d, z = uKam.z + (vV.z - uKam.z) * D / d; z += .07 * sin(h * 9. + uT * 1.1) * smoothstep(0., .8, h) + .05 * sin(h * 23. - uT * 1.7);
          vec2 s = vec2((z - uK.x) / uK.w + .5, h / uK.z + .03); vec4 e = s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1. ? texture2D(uS, s, 1.5) : vec4(0.); c.rgb = mix(c.rgb, mix(e.rgb, vec3(.09, .30, .27), .55), .60 * e.a * v0 * (1. - smoothstep(.2, 3.0, h))); }` : ''}
        vec2 p = vec2(vV.z, vV.x); c.rgb = mix(c.rgb, vec3(1., .97, .90), v0 * min(1., glimt(p, vec2(1.5, 1.9)) + glimt(p + 4.7, vec2(2.3, 2.6))) * .85);
        diffuseColor *= c;`); }; };
  // de putsade bilderna (vita kanter borta, varma stenar, vind i ormbunkarna) i stället för originalen
  const PUTSADE = med('bilder') ? new Set(['fraken-vagg', 'damm-bred', 'skog-vagg-vind', 'skog-vagg-2-vind', 'klippa-vind', 'klippa-2-vind', 'stenar-vind', 'stenar-2-vind', 'blomma-1', 'blomma-2', 'blomma-3', 'blomma-4']) : new Set(), bild = n => D3 + (PUTSADE.has(n) ? 'puts-' : '') + n + '.png';
  const ordn = x => 5 - 0.2 * x;   // bakom dinorna (10, 11), längst bort först
  const kort = async (fil, z, x, hojd, { vind = false, mask = null, vatten = false, skugga = 0, ank = 0, ton = null } = {}) => { const t = await las(fil), b = hojd * t.image.width / t.image.height, mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, fog: false }); if (ton && med('ton')) mat.color.setRGB(...ton);
    if (vind || mask) blas(mat, { z0: z - b / 2, bred: b, hojd, mask, styrka: mask ? (med('vaja') ? 2 : 1.4) : 1 }); if (vatten) glittra(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(b, hojd), mat); m.rotation.y = -PI / 2; m.position.set(x, hojd / 2 - ank * hojd, z); m.renderOrder = ordn(x); DAL.add(m);
    if (skugga) { const s = new THREE.Mesh(new THREE.PlaneGeometry(b * skugga, b * skugga * 0.45), new THREE.MeshBasicMaterial({ map: flack(0.34), transparent: true, depthTest: false, depthWrite: false })); s.rotation.set(-PI / 2, 0, -PI / 2); s.position.set(x, 0.002, z); s.renderOrder = 0.5; DAL.add(s); m.userData.skugga = s; } m.userData.b = b; return m; };
  // himlen (utan kullar) på Dinoland 1:s fond, och horisontbandet på 60 m: nederkanten i ögonhöjd = ängens horisont
  FOND.material.map = await las(D3 + 'himmel.jpg'); FOND.material.needsUpdate = true;
  const BJ = await (await fetch(D3 + 'band.json')).json(), BD = 60, BM = 2 * BD * Math.tan(15 * RG) * 16 / 9 / BJ.bild, BB = BJ.w * BM, BH = BJ.h * BM, bandMat = new THREE.MeshBasicMaterial({ map: await las(D3 + 'band.png'), transparent: true, depthTest: false, depthWrite: false, fog: false });
  blas(bandMat, { z0: 0, bred: BB, hojd: BH, mask: await TL.loadAsync(D3 + 'band-vind.png'), styrka: 3 });
  const BAND = new THREE.Mesh(new THREE.PlaneGeometry(BB, BH), bandMat); BAND.rotation.y = -PI / 2; BAND.renderOrder = -0.5; DAL.add(BAND); BAND.scale.x = 1.2;   // dalen är längre än bandet (kameran -27 till 114, och sneda vinklar ser längre åt sidan): bandet dras ut 20 %, en spegelvänd skarv syntes som ett V
  // en sak per bildbredd (9 m), långt ifrån varandra: skogskanten, fruktpalmen ur Dinoland 1, dammen, grottan
  const SAKER = [], FORMER = {};
    // mellanplanet: landformerna [bild, mitt z, avstånd x, höjd]. Skogen, klippan och slänterna är högre än bilden, så att de går ut genom överkanten. Foten tonar ut i ängen och får kritgräs framför sig
  // Varje plats är längre än en bild, så att scenen kan flytta sig inom platsen (Sanna 24/12: "they need so be a bit longer than shown here so scene can move arond"):
  // fortsättningen (-2) står 0,3 m bakom originalet, med sin avskurna kant gömd bakom originalets täta del
  // den mörka släntens branta vänsterände står bakom klippans sista trappsteg, så att slänten reser sig bakom stenen i stället för att sluta som en kant
  const KULLAR = [['skog-vagg-2', -23.65, 6.3, 6.6], ['skog-vagg', -9.5, 6, 6.6], ['fraken-vagg', 34, 18.5, 5], ['klippa-2', 61.7, 5.3, 6.4], ['klippa', 49, 5, 6.4],
    ['slanter-2', 88.16, 5.8, 3.8], ['slanter', 74.5, 5.5, 5.6], ['stenar', 103, 5.5, 2.6], ['stenar-2', 112.6, 5.9, 2.1]], KB = [];
  for (const [f, z, x, h] of KULLAR) { const m = FORMER[f] = await kort(bild(f), z, x, h, { mask: await TL.loadAsync(bild(f + '-vind')), ank: 0.02, ton: { klippa: [1.07, 0.97, 0.84], stenar: [1.05, 0.99, 0.88] }[f.replace('-2', '')] }); KB.push([z, x, m.userData.b]); SAKER.push([z, x, m.userData.b]); }
  // fjärrlagret: dämpade former mellan landformerna och horisonten. Skogen fortsätter bort bakom skogsväggen, så att dess sista träd syns ytterst till vänster från Stora ängen
  // slanter-0: den mörka slänten fortsätter åt vänster och sjunker bakom klippans trappsteg (Sanna 24/12: "the hill with palm trees ends to abrupt to the left"); dess avskurna högerkant står bakom släntens krön
  for (const [f, z, x, h] of [['fjarr-skog', -10, 26, 5], ['slanter-0', 58.38, 5.8, 4.5]]) FORMER[f] = await kort(D3 + f + '.png', z, x, h, { ank: 0.02 });
  FORMER.palm = await kort(med('bilder') ? D3 + 'puts-palm.png' : 'kritig/palm.png', 7.5, 1.7, 3.8, { vind: true, skugga: 0.5 }); SAKER.push([7.5, 1.7, FORMER.palm.userData.b]);
  // vattnet ligger platt på ängen (riktiga ytor, inte kort), så att stränderna glider rätt mot det som står bakom när kameran följer med.
  // Bäcken är målad rakt uppifrån och kommer långt bortifrån, förbi fräkenväggens vänstra ände och ut i dammen. Dammen ligger över bäckens mynning
  const DAMM = { z: 33, x: 11.5, bred: 14, djup: 13 }, BACK = { z: 21.2, x: 32.75, bred: 14, djup: 42.5 };
  const yta = async (fil, { z, x, bred, djup }, ro, spegel) => { const t = await las(fil), mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, fog: false }); t.anisotropy = 16; if (med('vatten')) vatten(mat, spegel && await las(bild(spegel[0])), spegel); else glittra(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(bred, djup), mat); m.rotation.set(-PI / 2, 0, -PI / 2); m.position.set(x, 0.003, z); m.renderOrder = ro; DAL.add(m);
    if (mat.userData.uK && spegel) { const f = FORMER[spegel[0]], v = new THREE.Vector3(); m.onBeforeRender = () => { f.getWorldPosition(v); mat.userData.uK.x = v.z; mat.userData.uK.y = v.x; }; }   /* speglingen följer med när dalen eller väggen flyttas */ return m; };
  const VATTENYTOR = { back: await yta(D3 + 'back.png', BACK, 0.44), damm: await yta(bild('damm-bred'), DAMM, 0.45, KULLAR.find(k => k[0] === 'fraken-vagg')) };
  // Jättarnas stig: stora fotspår som ligger platt på ängen, vänster och höger om en mjuk båge bort mot kullarna. Närmast kameran går de förbi dinorna
  const SPAR = await las(D3 + 'spar.png'), STIG = 74.3, FOTSPAR = [], stig = x => STIG + 0.5 * Math.sin(x * 0.5);   // de sista spåren från sandstigen mellan slänterna och ner förbi dinorna
  // spåret är en bild som alltid är vänd mot kameran, bara lite hoptryckt: platt på marken blir det utsmetat från sidan, och i riktigt perspektiv ser det ut som en hatt
  for (let i = 0; i < 2; i++) { const x = 2.1 + 1.6 * i, sida = i % 2 ? 1 : -1, m = new THREE.Sprite(new THREE.SpriteMaterial({ map: SPAR, color: 0xa6bd78, transparent: true, depthTest: false, depthWrite: false, fog: false, opacity: 1 - 0.08 * i }));
    m.scale.set(0.9, 0.9 * (0.75 - 0.05 * i), 1); m.position.set(x, 0, stig(x) + 0.55 * sida); m.renderOrder = 0.4; DAL.add(m); FOTSPAR.push(m); SAKER.push([m.position.z, x, 1.8], [m.position.z, x - 1.6, 1.8], [m.position.z, x + 1.6, 1.8]); }
  // kritgräset ur Dinoland 1: glest och ojämnt över hela ängen, aldrig där dinorna går (x = 0), och några tuvor vid foten av varje sak
  const TUV = await Promise.all([1, 2, 3, 4, 5, 6].map((i, n) => TL.loadAsync(med('vaxt') ? D3 + `puts-tuva-${[1, 2, 3, 5, 6, 3][n]}.png` : `kritig/gras-${i}.png`))); TUV.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  const BLOM = await Promise.all([1, 2, 3, 4].map(i => las(bild(`blomma-${i}`))));
  // tuvorna vajar: toppen skjuts i sidled, foten står still. Samma pustar som i kronorna
  const vaja = (mat, z, h) => { if (!med('vaja')) return mat; mat.customProgramCacheKey = () => 'vaja'; mat.onBeforeCompile = sh => { sh.uniforms.uT = VIND; sh.uniforms.uK = VSTYRKA; sh.uniforms.uZ = { value: z }; sh.uniforms.uH = { value: h };
    sh.vertexShader = 'uniform float uT, uK, uZ, uH;\n' + sh.vertexShader.replace('vec2 rotatedPosition;', 'alignedPosition.x += uK * uv.y * uH * (.10 * sin(uT * 1.15 - uZ * .5) + .035 * sin(uT * 2.9 + uZ * 7.)) * (.6 + .4 * sin(uT * .55 - uZ * .35));\nvec2 rotatedPosition;'); }; return mat; };
  const tuva = (t, z, x, h) => { const m = new THREE.Sprite(vaja(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: x < 0, fog: false }), z, h)); m.scale.set(h * t.image.width / t.image.height, h, 1); m.center.set(0.5, 0.04); m.position.set(x, 0, z); m.renderOrder = x < 0 ? 12 - 0.1 * x : ordn(x) + 0.05; DAL.add(m); if (x < 0) FRAMFOR.push(m); return m; }, FRAMFOR = [], TUVOR = [], BLOMMOR = [], FRANSAR = [], VAXTER = [], SKUGGOR = [], SOLFLACKAR = [];
  { let fr = 29; const sl = () => (fr = (fr * 16807) % 2147483647) / 2147483647;
    for (let i = 0, n = 0; n < 270 && i < 2200; i++) { const x = -2.4 + 12.8 * sl(), z = -38 + 160 * sl(); if ((x > -1.9 && x < 0.9) || ((z - DAMM.z) / (DAMM.bred / 2)) ** 2 + ((x - DAMM.x) / (DAMM.djup / 2)) ** 2 < 1.15 ||   /* närmare än så når tuvan upp över dinornas fötter */ SAKER.some(([sz, sx, b]) => Math.abs(x - sx) < 1.2 && Math.abs(z - sz) < b / 2 + 0.2)) continue; TUVOR.push(tuva(TUV[n++ % 6], z, x, (0.32 + 0.22 * sl()) * 150 / 220)); }
    for (const [z, x, b] of KB) for (let i = 0; i < b * 0.7; i++) TUVOR.push(tuva(TUV[Math.floor(6 * sl())], z + b * (sl() - 0.5) * 0.94, x - 0.1 - 0.9 * sl() ** 2, 0.3 + 0.2 * sl()));
    { const [gz, gx, gb] = KB.find((k, i) => KULLAR[i][0] === 'klippa'); for (let i = 0; i < 11; i++) TUVOR.push(tuva(TUV[Math.floor(6 * sl())], gz + gb * (0.055 + 0.2 * (i + sl()) / 11), gx - 0.03 - 0.3 * sl(), 0.2 + 0.14 * sl())); }   // gräs som växer in över sanden i grottans mynning
    for (const [z, x, b] of [SAKER.find(k => k[1] === 1.7)]) for (const [u, d] of [[-0.5, -0.05], [-0.2, -0.18], [0.24, -0.12], [0.5, -0.04]]) TUVOR.push(tuva(TUV[Math.floor(6 * sl())], z + u * (b < 4 ? 0.9 : b), x + d, 0.24 + 0.08 * sl()));
    // blommorna (Sanna 24/12: "maybe flower in grass"): en liten grupp per bildbredd, nedanför dinornas fötter
    for (const [i, z, x] of [[0, -11.8, -1.75], [1, -4.9, -1.6], [2, 9.9, -1.8], [3, 10.5, -1.55], [1, 27.6, -1.7], [0, 36.4, -1.65], [2, 45.3, -1.75], [0, 59, -1.7], [3, 67.5, -1.7], [1, 80, -1.6], [2, 92, -1.7], [0, 99, -1.65], [3, 108, -1.7], [1, -24, -1.7]]) BLOMMOR.push(tuva(BLOM[i], z, x, 0.36)); }
  // växtligheten vid fötterna: gräsremsor med ormbunkar framför landformernas raka fot (glapp vid gläntan, grottan och sandstigen), och några få egna växtgrupper.
  // FRANS: [bild, z, avstånd, bredd, spegelvänd], VAXT: [bild, z, avstånd, höjd] (1 ormbunke, 2 vass, 3 stenar, 5 rullad ormbunke)
  if (med('vaxt')) { const FT = await Promise.all([1, 2].map(i => las(D3 + `puts-frans-${i}.png`))), VT = await Promise.all([1, 2, 3, 3, 5].map(i => las(D3 + `puts-vaxt-${i}.png`)));
    for (const [i, z, x, b, sp, f = 1] of [[1, -29.4, 5.9, 7.4, 0, 0.86], [2, -22.4, 5.9, 7.4, 1, 0.86], [1, -15.6, 5.6, 7.4, 0, 0.86], [2, -12.6, 5.75, 6.4, 1, 0.8], [2, -4.4, 5.6, 7.4, 0, 0.86], [2, 29.4, 18.3, 9, 0], [1, 37.6, 18.3, 9.6, 1], [1, 44, 4.7, 7.4, 1], [2, 57.6, 4.7, 6.8, 0], [1, 63.4, 5, 6.8, 1], [2, 67.9, 5.1, 6.4, 1, 0.82], [1, 81.5, 5.1, 6.6, 0], [2, 88.5, 5.4, 7.4, 1]]) {
      const t = FT[i - 1], h = b * t.image.height / t.image.width, mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, fog: false, side: THREE.DoubleSide }); mat.color.setRGB(f, 0.5 + f / 2, f); blas(mat, { z0: z - b / 2, bred: b, hojd: h, fran: 0.3, styrka: 0.7 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), mat); m.rotation.y = -PI / 2; m.scale.x = sp ? -1 : 1; m.position.set(x, h / 2 - 0.22 * h, z); m.renderOrder = ordn(x) + 0.02; DAL.add(m); FRANSAR.push(m); }
    for (const [i, z, x, h] of [[1, -26.2, 4.7, 0.75], [5, -13.2, 4.6, 0.7], [3, -5.7, 4.4, 0.42], [3, 8.5, 1.5, 0.3], [2, 21, 17.2, 1.35], [2, 27.3, 9.6, 1.2], [2, 40.4, 12, 1.2], [1, 45, 4.2, 0.7], [3, 54.5, 4.2, 0.42], [1, 62.5, 4.4, 0.75], [3, 70.3, 4.6, 0.42], [1, 78.9, 4.6, 0.7], [5, 91, 4.8, 0.7], [1, 107.6, 4.9, 0.75]]) VAXTER.push(tuva(VT[i - 1], z, x, h)); }
  // ljuset på ängen: landformernas mjuka skugga vid foten (ängens egen gröna, mörkare och kallare) och varma solfläckar där det är öppet. Allt ligger fast på marken
  const platta = (map, z, x, b, d, ro, op = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, d), new THREE.MeshBasicMaterial({ map, transparent: true, opacity: op, depthTest: false, depthWrite: false, fog: false })); m.rotation.set(-PI / 2, 0, -PI / 2); m.position.set(x, 0.002, z); m.renderOrder = ro; DAL.add(m); return m; };
  const duk = (w, h, rita) => { const c = document.createElement('canvas'); c.width = w; c.height = h; rita(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; };
  if (med('skugga')) { let fr = 77; const sl = () => (fr = (fr * 16807) % 2147483647) / 2147483647;   // u: läget längs foten, bakkant (överst i duken) = formens fot
    for (const [z, x, b, djup, styrka] of [...KB.map(([z, x, b], i) => [z, x, b, ...({ skog: [4.2, 0.7], klippa: [3, 0.5], stenar: [1.7, 0.45] }[KULLAR[i][0].split('-')[0]] ?? [0, 0])]), [70, 5.5, 7, 2.6, 0.55], [79.9, 5.5, 6, 1.6, 0.35]]) { if (!djup) continue;
      const t = duk(1024, 256, g => { g.filter = 'blur(14px)'; g.fillStyle = 'rgb(62,98,52)'; g.beginPath(); g.moveTo(40, 0); for (let u = 40; u <= 984; u += 59) { const e = Math.min(1, Math.min(u - 40, 984 - u) / 160 + 0.15); g.quadraticCurveTo(u + 8, (90 + 120 * sl()) * e, u + 59, (70 + 70 * sl()) * e); } g.lineTo(984, 0); g.fill();
        g.filter = 'none'; g.globalCompositeOperation = 'destination-in'; const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#000'); gr.addColorStop(0.35, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 256); });
      SKUGGOR.push(platta(t, z, x + 0.15 - djup / 2, b, djup, 0.42, styrka)); } }
  if (med('ljus')) { const sol = duk(512, 256, g => { g.filter = 'blur(26px)'; g.fillStyle = 'rgb(206,222,122)'; g.beginPath(); g.ellipse(256, 128, 170, 62, 0, 0, 2 * PI); g.fill(); });   // solfläcken: jämn i mitten, mjuk kant
    for (const [z, x, b, d, a] of [[-25, 0.5, 13, 5, 0.42], [-9.5, 0.4, 13, 5, 0.42], [1, 17, 26, 16, 0.5], [11, 4.5, 15, 7, 0.42], [26, 3.4, 15, 6, 0.45], [40, 1.6, 12, 5, 0.4], [51, 0.6, 12, 4.6, 0.55], [74.5, 0.9, 12, 5, 0.5], [74.5, 22, 26, 22, 0.55], [90, 1.2, 14, 5, 0.42], [97, 14, 24, 16, 0.5], [105, 0.8, 13, 5, 0.42]]) SOLFLACKAR.push(platta(sol, z, x, b, d, 0.41, a)); }
  // löv och frön som seglar förbi ibland, ett åt gången: [bild, start-z, avstånd, starthöjd, första gången, period]. Tar 7 s ner, vaggar i sidled och tonas bort i gräset
  const LOV = !med('lov') ? [] : await Promise.all([[1, -13.5, 4.4, 3.5, 3, 23], [2, -6.8, 3.2, 3.6, 14, 23], [4, 28.5, 6, 3.4, 15, 21], [3, 69.5, 3.6, 3.6, 6, 25], [5, 4, 5, 3.6, 5, 24]].map(async ([i, z, x, y, t0, per]) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: await las(D3 + `puts-blad-${i}.png`), transparent: true, depthTest: false, depthWrite: false, fog: false })), k = m.material.map.image, l = 0.24 / Math.max(k.width, k.height);
    m.scale.set(k.width * l, k.height * l, 1); m.renderOrder = ordn(x) + 0.1; DAL.add(m); return { m, z, x, y, t0, per }; }));
  const lov = t => { for (const { m, z, x, y, t0, per } of LOV) { const s = ((t - t0) % per + per) % per, u = s / 7; m.layers.mask = +(u < 1.12); if (u >= 1.12) continue; const v = Math.min(1, u);
    m.position.set(x, y * (1 - v) + 0.06 + 0.10 * Math.sin(v * 15) * (1 - v), z + 2.6 * v + 0.34 * Math.sin(v * 7.5)); m.material.rotation = 0.8 * Math.cos(v * 7.5) + 0.6 * v; m.material.opacity = Math.min(1, u * 8) * Math.min(1, (1.12 - u) / 0.12); } };
  // PER BILDRUTA, för vilken kamera som helst (kam ska vara ställd): vind, vatten och löv, och det som följer kameran. Horisonten är alltid i kamerans höjd: fonden och bandet har nederkanten där.
  // Bandet står still 60 m bort, så att horisonten glider långsamt i sidled. Tittar kameran längs dalen (mer än 45° åt sidan) skulle det synas på kant: då vänds det mot kameran
  const D_ = new THREE.Vector3(), stall = t => { VIND.value = t; lov(t); const p = kam.position, dz = DAL.position.z; kam.getWorldDirection(D_).setY(0).normalize();
    for (const m of FRAMFOR) m.layers.mask = +((m.position.x - p.x) * D_.x + (m.position.z + dz - p.z) * D_.z > 1.8);   // tuvor närmare kameran än 1,8 m fyller bilden i en närbild. Lager och inte visible: visible är avsnittets
    FOND.position.copy(p).addScaledVector(D_, 150); FOND.lookAt(p); const langs = D_.x < 0.7;
    BAND.position.set(langs ? p.x + BD * D_.x : BD - KD, p.y + BH / 2, langs ? p.z + BD * D_.z - dz : window.DALEN?.bandZ ?? 48); BAND.rotation.y = langs ? Math.atan2(-D_.x, -D_.z) : -PI / 2;
    if (POL) POL.position.z = p.z + (langs ? 8 * D_.z : -p.x * D_.z / D_.x) - 1.5; };
  if (!STILL) {   // AVSNITTETS LÄGE
    // Dalens kort har inget djuptest (foten sticker ner under ängen), och genomskinligt ritas efter allt ogenomskinligt: de skulle hamna framför avsnittets egna saker. Därför ritas allt bakom dinorna först av allt,
    // i samma ordning som i stillbilderna, i kön för ogenomskinliga saker: himlen, solen, ängen, skuggorna, dalen, och sedan allt annat. Det gamla ordningstalet −1 till 5,2 blir −1 till −0,38
    const forst = (o, ro) => { o.renderOrder = ro; const m = o.material; if (m.blending === THREE.NormalBlending) Object.assign(m, { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }); m.transparent = false; m.needsUpdate = true; };
    forst(FOND.children.find(o => o.material.blending === THREE.AdditiveBlending), -0.99); mark.renderOrder = -0.98; forst(SKUGGYTA, -0.9); if (POL) forst(POL, -0.86);
    for (const o of DAL.children) if (o.renderOrder < 6) forst(o, -0.9 + 0.1 * o.renderOrder);
    window.DALEN = { bandZ: 48, grupp: DAL, former: FORMER, vatten: VATTENYTOR, band: BAND, tuvor: TUVOR, blommor: BLOMMOR, fransar: FRANSAR, vaxter: VAXTER, skuggor: SKUGGOR, solflackar: SOLFLACKAR, fotspar: FOTSPAR, lov: LOV.map(l => l.m), stall, vaja, vind: k => { VSTYRKA.value = k; },
      flytta: (meter, z = 0) => { DAL.position.z = z - meter; },
      flyttaForm: (namn, dz) => { const f = FORMER[namn], { x, z } = f.position, alla = [f, ...[...TUVOR, ...VAXTER, ...FRANSAR, ...SKUGGOR].filter(o => Math.abs(o.position.z - z) < f.userData.b / 2 + 0.2 && o.position.x > x - 2 && o.position.x < x + 0.3)]; for (const o of alla) o.position.z += dz; return alla; },   // med gräset, växterna och skuggan vid foten
      farga: ton => DAL.traverse(({ material: m }) => m?.color.copy(m.userData.f0 ??= m.color.clone()).multiply(ton)) }; }
  if (STILL) { const GANG = q.has('gang') && { fran: [-27, 22, 48, 69], bit: 12, tid: 48 };   // fyra bitar med raka klipp: skogen, dammen, klippan, stigen
  const VINDPROV = q.has('vind') && { kam: [-9.5, 32, 74.5], bit: 6, tid: 18 };   // stilla kamera utan dinor: för att mäta vind och vatten
  const gangLage = t => ({ kam: GANG.fran[Math.min(3, Math.floor(t / GANG.bit))] + KLIPP_FART * (t % GANG.bit), rosa: { z: 1.2, gang: t / KLIPP_TID % 1, nick: 3 * Math.sin(2 * PI * t / KLIPP_TID) }, lilla: { z: -1.5, gang: t / 0.62 % 1, steg: KLIPP_FART * 0.62 } });
  window.DURATION = (GANG || VINDPROV)?.tid ?? LAGEN.length;
  window.seek = async tt => { const S = VINDPROV ? { kam: VINDPROV.kam[Math.min(2, Math.floor(tt / VINDPROV.bit))] } : GANG ? gangLage(tt) : LAGEN[Math.min(LAGEN.length - 1, Math.round(tt))], kz = S.kam, ky = (FOT - HOR) * 1080 / PPM; 
    // kameran tittar vågrätt ur ögonhöjd; bilden flyttas i höjdled (inte lutas), så att raka stammar förblir raka och horisonten hamnar på HOR.
    // Andra utsnitt (S.vy): hojd = bildens höjd i meter vid dinorna (helbild 5,14), y = kamerans höjd, hor = var horisonten hamnar i bilden, vrid = grader åt sidan runt målet, dz = målet i sidled från kam
    const V = S.vy || {}, kY = V.y ?? ky, d = V.hojd ? V.hojd / (2 * Math.tan(15 * RG)) : KD, vr = (V.vrid || 0) * RG, mz = kz + (V.dz || 0);
    kam.position.set(-d * Math.cos(vr), kY, mz - d * Math.sin(vr)); kam.lookAt(0, kY, mz); kam.setViewOffset(W, H, 0, (0.5 - (V.hor ?? HOR)) * H, W, H); kam.updateMatrixWorld();
    FOND.visible = mark.visible = true; stall(tt); if (POL) POL.position.z = kz - 1.5;
    for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = BLINK_L = BARL = 0; Object.assign(window, { BAR: 0, BAR_KLASE: 0, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0 });
    hel.visible = skuggaF.visible = L.grp.visible = L.skugga.visible = false; UT.leende = UTL.leende = 0.7; if (S.rosa) rosa({ ...S.rosa, z: kz + S.rosa.z }); if (S.lilla) lilla({ ...S.lilla, z: kz + S.lilla.z });
    sol.position.copy(hel.position).setY(0).add(SOL_OFF); sol.target.position.copy(hel.position).setY(0); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {};
    r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (S.rosa) ansikte(); if (S.lilla) ansikteLilla(); };
  }
}
