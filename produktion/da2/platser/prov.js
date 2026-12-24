// Dinolands platser: 3D-dinorna i en målad bild i lager (fonden bakom, 3D-dinorna, förgrunden framför). Körs sist i bas.html:s modul (prov.html).
// lagen.json: en rad per bild. fond, fram: bilderna · hor: ögonhöjden, fot: var x = 0 ligger på marken (båda andel uppifrån) · ppm: bildpunkter per meter vid x = 0 (i 1920 × 1080)
// rosa, lilla: { z: m från mitten (+ höger), x: m bort från kameran, rot, nick, vand, lut: markens lutning i grader (+ uppför åt höger), y: markens höjd i m, gang: steg i gångcykeln 0–1 }
// Marken är plan där scenen spelas (Sanna 24/12: "we will need a flat surface for the scene with dinos"). På en kulle ("make sure dinos can walk on kuperad mark")
// lutar hela kroppen med marken, så att alla fyra fötterna står på slänten, och halsen rätas upp lika mycket.
{ const PI = Math.PI, LS = 0.84, L = LILLA, w = new THREE.Vector3(), TL = new THREE.TextureLoader(), lasT = async f => { const t = await TL.loadAsync('../platser/' + f); t.colorSpace = THREE.SRGBColorSpace; return t; };
  L.S *= LS; for (const n in L.FOT0) L.FOT0[n].multiplyScalar(LS); L.skugga.scale.setScalar(LS);
  // allt som hör till avsnitt 1:s plats göms: palmen, stenarna, tuvorna, marken och fonden
  for (const k of [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), window.FOND, mark, TROLL?.grupp]) if (k) k.visible = false;
  for (const o of scen.children) if (o.isSprite) o.visible = false;
  for (const o of scen.children) if (o.isMesh && o !== skuggaF && o !== L.skugga && !(o.material instanceof THREE.ShadowMaterial)) o.visible = false;
  const SKUGGYTA = scen.children.find(o => o.material instanceof THREE.ShadowMaterial);
  const TUV = await Promise.all([1, 2, 3, 4, 5, 6].map(i => TL.loadAsync(`kritig/gras-${i}.png`))); TUV.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  const tuvor = Array.from({ length: 24 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TUV[i % 6], transparent: true, depthTest: false, depthWrite: false })); s.center.set(0.5, 0.06); s.renderOrder = 60; s.visible = false; scen.add(s); return s; });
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
  // den mjuka skuggan under kroppen: mörk olivgrön med jämn kärna, så att dinorna står på gräset (bas.html:s egen är för svag mot målningen)
  { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(44,66,20,0.62)'); gr.addColorStop(0.55, 'rgba(44,66,20,0.42)'); gr.addColorStop(1, 'rgba(44,66,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; for (const m of [skuggaF, L.skugga]) { m.material.map = t; m.material.needsUpdate = true; m.renderOrder = -1; } }
  const fonder = {}, hamta = async f => f && (fonder[f] ??= await lasT(f));
  for (const S of [...LAGEN, { fond: 'langa-dalen/hela.jpg' }]) { await hamta(S.fond); await hamta(S.fram); }
  // utsnittet ur målningen, 16:9: mitt = var i bredd (0–1), hojd = hur stor del av höjden som syns (1 = hela), topp = var utsnittet börjar uppifrån (0–1)
  function tack(img, S) { const h = img.height * (S.hojd ?? 1), b = h * W / H; return [Math.min(img.width - b, Math.max(0, img.width * (S.mitt ?? 0.5) - b / 2)), Math.min(img.height - h, img.height * (S.topp ?? 0)), b, h]; }
  // fonden ritas på en egen duk varje gång, så att vattnet kan röra sig bakom dinorna
  const FC = document.createElement('canvas'); FC.width = W; FC.height = H; const fc = FC.getContext('2d'), FT = new THREE.CanvasTexture(FC); FT.colorSpace = THREE.SRGBColorSpace;
  // vattnet: de målade ljusa strecken i dammen (vatten.png) glider sakta i sidled och tonar in och ut, svagt (Sanna 24/12: "the water will need to be animated subtle")
  const VA = await (await fetch('../platser/langa-dalen/vatten.json')).json(), VB = (await lasT('langa-dalen/vatten.png')).image, VC = document.createElement('canvas'); VC.width = VB.width; VC.height = VB.height; const vc = VC.getContext('2d');
  function fondRita(img, S, t) { const [bx, by, bb, bh] = tack(img, S), k = W / bb; fc.drawImage(img, bx, by, bb, bh, 0, 0, W, H); if (!S.fond.startsWith('langa-dalen/')) { FT.needsUpdate = true; return; }
    vc.clearRect(0, 0, VC.width, VC.height); vc.globalCompositeOperation = 'source-over';
    for (const [fas, ner] of [[0, 0.05], [0.5, -0.06]]) { const u = (t / 6 + fas) % 1; vc.globalAlpha = 0.85 * Math.sin(PI * u) ** 2; vc.drawImage(VB, VC.width * 0.09 * (u - 0.5), VC.height * ner); }
    vc.globalAlpha = 1; vc.globalCompositeOperation = 'destination-in'; vc.drawImage(VB, 0, 0);
    fc.globalCompositeOperation = 'lighten'; fc.drawImage(VC, (VA.x * img.width - bx) * k, (VA.y * img.height - by) * k, VA.b * img.width * k, VA.h * img.height * k); fc.globalCompositeOperation = 'source-over'; FT.needsUpdate = true; }
  // vinden i träden (Sanna 24/12: "a bit animation in trees", "like slight wind rustle"): bilden böjs där vind.png är ljus (kronorna; stammens fot är svart och står still).
  // En långsam gung för hela kronan och ett svagt prassel som skiljer sig från blad till blad, i mjuka vindpustar som drar från vänster till höger
  const VK = await TL.loadAsync('../platser/langa-dalen/vind.png'), VRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType }), VS = new THREE.Scene(), VM = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: { bild: { value: FT }, vind: { value: VK }, ruta: { value: new THREE.Vector4() }, t: { value: 0 }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, k: { value: 1 } },
    vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `varying vec2 v; uniform sampler2D bild, vind; uniform vec4 ruta; uniform float t, k; uniform vec2 px;
      void main() { vec2 p = ruta.xy + v * ruta.zw; float s = texture2D(vind, p).r, x = p.x * 40., pust = .55 + .45 * sin(t * .55 - x * .35);
        vec2 d = vec2(sin(t * 1.15 - x * .8) * 7. * pust + sin(t * 3.6 - x * 9. + p.y * 60.) * 1.6 * pust, sin(t * 3.1 + x * 11. + p.y * 45.) * 1.4 * pust) * s * k;
        gl_FragColor = texture2D(bild, v - d * px); }` });
  { const q0 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), VM); q0.frustumCulled = false; VS.add(q0); } FT.generateMipmaps = false; FT.minFilter = THREE.LinearFilter;
  function blas(img, S, t) { if (!S.fond.startsWith('langa-dalen/')) { scen.background = FT; return; } const [bx, by, bb, bh] = tack(img, S), U = VM.uniforms; U.ruta.value.set(bx / img.width, 1 - (by + bh) / img.height, bb / img.width, bh / img.height); U.t.value = t; U.k.value = H / 1080 / (S.hojd ?? 1);
    r.setRenderTarget(VRT); r.render(VS, kam); r.setRenderTarget(null); scen.background = VRT.texture; }
  // ?gang: båda går åt höger och kameran följer med, så att målningen glider förbi (Sanna 24/12: "dinos might move and camera might move so diffrent bg will show"). Farten är hundgångens, så att fötterna står still mot marken
  const GANG = q.has('gang') && { fran: 0.36, tid: 16, ppm: 285 };
  const gangLage = t => { const img = fonder['langa-dalen/hela.jpg'].image, x = KLIPP_FART * t; return { fond: 'langa-dalen/hela.jpg', hor: 0.44, fot: 0.855, ppm: GANG.ppm, mitt: GANG.fran + x * GANG.ppm / 1080 * img.height / img.width, rosa: { z: 0.95, gang: t / KLIPP_TID % 1, nick: 3 * Math.sin(2 * PI * t / KLIPP_TID) }, lilla: { z: -1.35, gang: t / 0.62 % 1, steg: KLIPP_FART * 0.62 } }; };
  window.DURATION = GANG ? GANG.tid : LAGEN.length;
  window.seek = async tt => { const S = GANG ? gangLage(tt) : LAGEN[Math.min(LAGEN.length - 1, Math.round(tt))], ppm = S.ppm * H / 1080, D = H / 2 / Math.tan(15 * RG) / ppm;
    // kameran tittar vågrätt ur ögonhöjd; bilden flyttas i höjdled (inte lutas), så att raka stammar förblir raka och horisonten hamnar på S.hor
    kam.position.set(-D, (S.fot - S.hor) * H / ppm, 0); kam.lookAt(1, kam.position.y, 0); kam.setViewOffset(W, H, 0, (0.5 - S.hor) * H, W, H); kam.updateMatrixWorld();
    for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = BLINK_L = BARL = 0; Object.assign(window, { BAR: 0, BAR_KLASE: 0, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0 });
    hel.visible = skuggaF.visible = L.grp.visible = L.skugga.visible = false; UT.leende = UTL.leende = 0.7; if (S.rosa) { Object.assign(UT, S.rosa.min); rosa(S.rosa); } if (S.lilla) { Object.assign(UTL, S.lilla.min); lilla(S.lilla); }
    // ingen kastad skugga: ytan som tar emot den kan bara luta åt ett håll och skar bort den gula dinon. Var och en har sin mjuka skugga under kroppen
    const L0 = S.rosa ?? S.lilla ?? {}; SKUGGYTA.visible = false;
    sol.position.copy(hel.position).setY(L0.y ?? 0).add(SOL_OFF); sol.target.position.copy(hel.position).setY(L0.y ?? 0); sol.target.updateMatrixWorld();
    tuvor.forEach((s, i) => { const T = S.tuvor?.[i]; s.visible = !!T; if (T) { const [z, h, x = -0.45, y = 0] = T; s.scale.set(h * 1.45, h, 1); s.position.set(x, y, z); } });
    fondRita(fonder[S.fond].image, S, tt); blas(fonder[S.fond].image, S, tt); scen.onBeforeRender = () => {};
    r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (S.rosa) ansikte(); if (S.lilla) ansikteLilla(); if (S.fram) ctx.drawImage(fonder[S.fram].image, ...tack(fonder[S.fram].image, S), 0, 0, W, H); };
}
