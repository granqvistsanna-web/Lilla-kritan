// Dinoland 4: stillbildsprov av gungan i avsnitt 1:s scen. Körs sist i bas.html:s modul (se prov.html), så scenens egna namn (hel, LILLA, kam …) gäller.
// Allt på stocken ställs när den är VÅGRÄT och tippas sedan runt stenens topp i ett enda steg (tippa), så ingen fot kan glida mot stocken.
{ const Z0 = -1.5, LANGD = 7, BR = 1.0, TJ = 0.18, STEN = 0.45, TOPP = STEN + TJ, ZR = -2.5, ZL = 2.6, LS = 0.84 /* som avsnitt 2 */, MAXV = Math.asin(STEN / (LANGD / 2)), PI = Math.PI;
  const n_ = (k, d) => +(q.get(k) ?? d), V = (x, y, z) => new THREE.Vector3(x, y, Z0 + z);
  LILLA.S *= LS; for (const n in LILLA.FOT0) LILLA.FOT0[n].multiplyScalar(LS);
  for (const k of KORT.slice(1)) k.visible = false; KORT_SKUGGOR.forEach((m, i) => { if (i < 3) m.visible = false; }); for (const F of FLER) F.m.visible = F.sk.visible = false; if (TROLL) TROLL.grupp.visible = false;
  // palmen utanför helbilden: korten ritas utan djuptest, så stammen hamnade framför stockens ände när den stod bakom
  for (const k of [KORT[0], window.KLASE_KORT]) if (k) (k.userData.p0 ??= k.position.clone()).add(new THREE.Vector3(n_('palmx', 6), 0, n_('palmz', -14)));
  for (const o of scen.children) if (o.isSprite) { o.material.depthTest = true; if (Math.abs(o.position.z - Z0) < 4.2 && Math.abs(o.position.x) < 1.6) o.visible = false; }

  // ---- stocken: kluven, platt ljus ovansida, rund bark under ----
  let fro = 11; const sl = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
  const duk = (w, h, rita) => { const c = document.createElement('canvas'); c.width = w; c.height = h; rita(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
  const drag = (g, x, y, l, am, br, farg) => { g.strokeStyle = farg; g.lineWidth = br; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 16; k++) g.lineTo(x + l * k / 16, y + am * Math.sin(k / 16 * 5 + x)); g.stroke(); };
  const bark = duk(4096, 256, (g, w, h) => { g.fillStyle = '#a07a55'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) drag(g, w * sl() - 100, h * sl(), 80 + 260 * sl(), 5, 4 + 8 * sl(), sl() < 0.5 ? 'rgba(210,178,134,0.45)' : 'rgba(110,76,48,0.4)'); for (let i = 0; i < 140; i++) drag(g, w * sl() - 100, h * sl(), 120 + 260 * sl(), 6, 4 + 5 * sl(), 'rgba(84,54,34,0.8)'); for (const x of [620, 1730, 2650, 3420]) for (const [e, f] of [[1.3, '#6b4830'], [1, '#c09a6c'], [0.66, '#7d5638'], [0.4, '#cda777']]) { g.fillStyle = f; g.beginPath(); g.ellipse(x, h * 0.52, 46 * e, 38 * e, 0, 0, 2 * PI); g.fill(); } });
  const tra = duk(4096, 256, (g, w, h) => { g.fillStyle = '#ecd0a0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 180; i++) drag(g, w * sl() - 100, h * sl(), 200 + 500 * sl(), 4, 2 + 4 * sl(), sl() < 0.5 ? 'rgba(186,134,82,0.4)' : 'rgba(255,240,208,0.5)'); });
  const bage = Array.from({ length: 25 }, (_, i) => { const a = PI * i / 24; return [-BR / 2 * Math.cos(a), TJ - TJ * Math.sin(a) ** 0.7]; });   // tvärsnittet, underkanten i y = 0
  const yta = (rader, uvf) => { const p = [], uv = [], ix = [], n = rader.length; rader.forEach(([x, y], i) => { for (const s of [0, 1]) { p.push(x, y, (s - 0.5) * LANGD); uv.push(...uvf(s, i / (n - 1))); } if (i) ix.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const lamb = (map, e) => new THREE.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: e, color: 0x8c8c8c, side: THREE.DoubleSide, fog: false });
  const gunga = new THREE.Group(), under = new THREE.Mesh(yta(bage, (s, u) => [s, u]), lamb(bark, 0.42)), ovan = new THREE.Mesh(yta([[-BR / 2, TJ], [BR / 2, TJ]], (s, u) => [s, u]), lamb(tra, 0.42));
  const andeG = new THREE.ShapeGeometry(new THREE.Shape(bage.map(p => new THREE.Vector2(...p)))), kant = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, LANGD), new THREE.MeshBasicMaterial({ color: '#7a5233', fog: false }));
  gunga.add(under, ovan, kant); kant.position.set(-BR / 2, TJ, 0); for (const s of [-1, 1]) { const m = new THREE.Mesh(andeG, new THREE.MeshBasicMaterial({ color: '#d9b079', side: THREE.DoubleSide, fog: false })); m.position.z = s * LANGD / 2; gunga.add(m); }
  gunga.traverse(o => { if (o.isMesh) { o.castShadow = o !== kant; o.receiveShadow = o === ovan; } }); scen.add(gunga);

  // ---- stenarna: avsnitt 1:s Flow-stenar som kort vända mot kameran; de på stocken lutar med den ----
  const J = await (await fetch('kritig/sten-fler.json')).json(), tl = new THREE.TextureLoader();
  const stenKort = async (j, b, h, x, z, y = 0) => { const t = await tl.loadAsync('kritig/' + J[j].fil); t.colorSpace = THREE.SRGBColorSpace; const g = new THREE.PlaneGeometry(b, h); g.translate(0, h / 2, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); m.userData = { p: V(x, y, z) }; m.renderOrder = 5; scen.add(m); return m; };
  const FAST = [await stenKort(1, 1.5, STEN + 0.06, 0, 0), await stenKort(0, 0.8, 0.3, -1.0, 1.3)], VIKT = []; for (const [i, z] of [1.6, 1.15, 0.7].entries()) VIKT.push(await stenKort([1, 3, 2][i], 0.4, 0.35, -0.05, z, TOPP));
  const pol = (b, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), KORT_SKUGGOR[0].material.clone()); m.rotation.x = -PI / 2; m.scale.set(d, b, 1); m.position.copy(V(x, 0.002, z)); m.renderOrder = 0.5; scen.add(m); }; pol(1.9, 1.3, 0, 0); pol(1.0, 0.6, -1.0, 1.3);
  const KONT = [[0.95, ZR + 0.02], [0.75, ZL - 0.08]].map(([l, z]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), KORT_SKUGGOR[0].material.clone()); m.rotation.x = -PI / 2; m.scale.set(0.72, l, 1); m.position.set(0, TJ + 0.004, z); m.renderOrder = 6; m.material.depthTest = true; gunga.add(m); return m; });   // kontaktskuggor på stocken
  // den gula blomman vid rosa dinons ände (blomman ur avsnitt 2)
  const blomT = duk(128, 256, (g, w, h) => { g.strokeStyle = '#6f9149'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2, h - 4); g.quadraticCurveTo(w / 2 - 14, h * 0.6, w / 2, h * 0.3); g.stroke(); g.fillStyle = '#7da055'; g.beginPath(); g.ellipse(w / 2 + 18, h * 0.68, 20, 9, -0.6, 0, 2 * PI); g.fill();
    g.fillStyle = '#ffd43b'; for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI - 0.3; g.beginPath(); g.ellipse(w / 2 + 26 * Math.cos(a), h * 0.3 + 26 * Math.sin(a), 24, 18, a, 0, 2 * PI); g.fill(); } g.fillStyle = '#e58a2b'; g.beginPath(); g.arc(w / 2, h * 0.3, 14, 0, 2 * PI); g.fill(); });
  const blomma = new THREE.Sprite(new THREE.SpriteMaterial({ map: blomT, transparent: true, depthWrite: false })); blomma.scale.set(0.27, 0.54, 1); blomma.center.set(0.5, 0.02); blomma.position.copy(V(-0.62, 0, -3.15)); scen.add(blomma);

  Object.assign(sol.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5 }); sol.shadow.camera.updateProjectionMatrix();

  // ---- tippningen: runt punkten där stocken vilar på stenen. v > 0: rosa dinons ände ner ----
  const tippa = (v, ...objs) => { const M = new THREE.Matrix4().makeTranslation(0, STEN, Z0).multiply(new THREE.Matrix4().makeRotationX(-v)).multiply(new THREE.Matrix4().makeTranslation(0, -STEN, -Z0)); for (const o of objs) { o.applyMatrix4(M); o.updateMatrixWorld(true); } return M; };

  // ---- lilla dinons sittpose, ställd på vågrät stock ----
  const L = LILLA, km = L.km[0], w = new THREE.Vector3(), BENB = new Set(L.BEN_L.flatMap(b => b.slice(0, 4)).map(n => L.B[n])), si = km.geometry.attributes.skinIndex, sw = km.geometry.attributes.skinWeight;
  const DELAR = { kropp: [], svans: [], fot: {} }; for (let i = 0; i < si.count; i++) { let b = 0; for (let k = 1; k < 4; k++) if (sw.getComponent(i, k) > sw.getComponent(i, b)) b = k; const o = km.skeleton.bones[si.getComponent(i, b)]; (/^tail/.test(o.name) ? DELAR.svans : BENB.has(o) ? [] : DELAR.kropp).push(i); }
  const lagst = (ix) => { km.skeleton.update(); let m = 9; for (const i of ix) { km.getVertexPosition(i, w); m = Math.min(m, w.applyMatrix4(km.matrixWorld).y); } return m; };
  { L.grp.rotation.set(0, 0, 0); L.grp.position.set(0, 0, 0); L.grp.scale.setScalar(LS); L.grp.updateMatrixWorld(true); km.skeleton.update(); const F = L.BEN_L.map(b => b[3]); for (const f of F) DELAR.fot[f] = [];
    for (const j of L.SULOR) { km.getVertexPosition(j, w); w.applyMatrix4(km.matrixWorld); DELAR.fot[F.reduce((a, f) => Math.hypot(L.FOT0[f].x - w.x, L.FOT0[f].z - w.z) < Math.hypot(L.FOT0[a].x - w.x, L.FOT0[a].z - w.z) ? f : a)].push(j); } }
  function sitt() { const P = n_('lut', 0.28), Y = PI + n_('vrid', 1.1), fr = n_('fram', -0.14), frr = n_('framr', -0.2), bk = n_('bak', 0.46), bkr = n_('bakr', 0.47), ta = n_('ta', 0.66), ut = n_('ut', 0.55), utr = n_('utr', 1.05), sv = n_('svans', 0.08), dy = {};
    for (const n in L.B) L.B[n].quaternion.copy(L.V[n]); L.grp.visible = true; L.grp.rotation.order = 'YXZ'; L.grp.rotation.set(-P, Y, 0); L.grp.scale.setScalar(LS); L.grp.position.copy(V(n_('sidx', -0.1), TOPP, ZL)); L.grp.updateMatrixWorld(true);
    L.grp.position.y += TOPP + KANT * 0.9 - lagst(DELAR.kropp); L.grp.updateMatrixWorld(true);   // rumpan på stocken
    ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05'].forEach(n => vridL(n, sv, n_('svsid', -0.4), 0)); L.grp.updateMatrixWorld(true);
    for (let k = 0; k < 6; k++) {   // rumpan (svansroten) vilar på stocken; sedan fötterna: ställ, mät sulan mot stocken, rätta höjden
      L.grp.position.y += TOPP + KANT * 0.9 - Math.min(lagst(DELAR.kropp), lagst(DELAR.svans)); L.grp.updateMatrixWorld(true);
      for (const n of L.BEN_L.flat()) if (L.B[n]) L.B[n].quaternion.copy(L.V[n]); L.grp.updateMatrixWorld(true);
      lillaIK(f => { const F = L.FOT0[f], fram = f.startsWith('front'), h = f.endsWith('R'); return new THREE.Vector3(F.x, 0, F.z + (fram ? (h ? frr : fr) : h ? bkr : bk)).applyAxisAngle(new THREE.Vector3(0, 1, 0), Y).add(V(n_('sidx', -0.1), TOPP + F.y + (dy[f] ?? 0), ZL)); }, f => P - (f.startsWith('front') ? 0 : ta));
      for (const [n, v] of [['rearLwrL', ut], ['rearLwrR', -utr]]) { const b = L.B[n], a = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), v), w0 = b.getWorldQuaternion(new THREE.Quaternion()); b.quaternion.copy(b.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(a.multiply(w0))); }   // bakbenen isär, runt lodlinjen genom höften
      L.grp.updateMatrixWorld(true); for (const f in DELAR.fot) dy[f] = (dy[f] ?? 0) + TOPP + KANT * 0.9 - lagst(DELAR.fot[f]); } }

  const LAGEN = [[0, true], [MAXV, false], [-MAXV, true]];   // vågrätt med tre stenar, rosa dinon nere (1:09), lilla dinon nere (2:49)
  function stall(i) { const [v, vikt] = LAGEN[i];
    for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = 0; BLINK_L = 0; BARL = 0; Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: false, KLASE_SVEP_POS: -1 });
    vila(); hel.rotation.set(0, 0, 0); DEL(0, 26, 0); stallPa(Z0 + ZR, TOPP); sitt();
    gunga.position.set(0, STEN, Z0); gunga.rotation.set(0, 0, 0); skuggaF.rotation.set(-PI / 2, 0, 0); skuggaF.position.copy(V(0, TOPP + 0.004, ZR)); L.skugga.visible = true; L.skugga.rotation.set(-PI / 2, 0, 0); L.skugga.position.copy(V(0, TOPP + 0.004, ZL)); L.skugga.scale.setScalar(LS);
    const M = tippa(v, gunga, hel, L.grp, skuggaF, L.skugga);
    VIKT.forEach(m => { m.visible = vikt; m.position.copy(m.userData.p).applyMatrix4(M); }); FAST.forEach(m => m.position.copy(m.userData.p));
    const mot = x => x.add(new THREE.Vector3(-n_('mot', 3), 0, 0));   // ansiktet lite mot kameran
    for (let k = 0; k < 2; k++) { sikta(mot(lillaOgon()), 0.75); lillaSikta(mot(ogonMitt()), 0.75); }
    blomma.material.rotation = i === 1 ? 1.25 : 0; if (i === 0) UT.leende = UTL.leende = 1; if (i === 2) { UT.forv = 1; UTL.leende = 1; } return M; }

  function kamera_(n) { const nara = n > 2;
    const mal = nara ? L.grp.position.clone().add(new THREE.Vector3(0, 0.5, -0.1)) : V(0, n_('maly', 1.05), 0.05), dir = new THREE.Vector3(-1, n_('kamy', 0.13), 0).normalize(), hojd = nara ? 2.1 : n_('hojd', 4.6);
    kam.position.copy(mal).addScaledVector(dir, hojd / (2 * Math.tan(15 * RG))); kam.lookAt(mal); kam.clearViewOffset(); kam.updateMatrixWorld(); }
  window.DURATION = 9;
  window.seek = async t => { const n = Math.round(t), i = n % 3; stall(i);
    kamera_(n);
    sol.position.copy(V(0, 0, 0)).add(SOL_OFF); sol.target.position.copy(V(0, 0, 0)); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort();
    for (const m of [...FAST, ...VIKT]) { m.quaternion.copy(kam.quaternion); if (VIKT.includes(m)) m.rotateZ(LAGEN[i][0]); }
    r.render(scen, kam); ctx.clearRect(0, 0, W, H); ansikte(); ansikteLilla(); };

  // ---- mätningen (--tider): i stockens eget rum, så att den gäller i alla lägen ----
  // syns fötterna? varje fot i egen färg, resten av kroppen svart: fotens bildpunkter med kroppen i vägen delat med foten ensam
  const synligt = (() => { const F = L.BEN_L.map(b => [b[3], b[2]]), rt = new THREE.WebGLRenderTarget(960, 540), px = new Uint8Array(960 * 540 * 4), sc = new THREE.Scene(), g0 = km.geometry, ix = g0.index ? [...g0.index.array] : [...Array(si.count).keys()];
    const fotI = j => { let b = 0; for (let k = 1; k < 4; k++) if (sw.getComponent(j, k) > sw.getComponent(j, b)) b = k; const n = km.skeleton.bones[si.getComponent(j, b)].name; return F.findIndex(f => f.includes(n)); };
    const del = [[], [], [], [], []]; for (let k = 0; k < ix.length; k += 3) del[fotI(ix[k]) + 1].push(ix[k], ix[k + 1], ix[k + 2]);
    const M = del.map((d, k) => { const g = g0.clone(); g.clearGroups(); g.setIndex(d); const m = new THREE.SkinnedMesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(k & 1, (k >> 1) & 1, (k >> 2) & 1), side: THREE.DoubleSide, fog: false, toneMapped: false })); m.bind(km.skeleton, km.bindMatrix); m.frustumCulled = false; m.matrixAutoUpdate = false; m.matrixWorldAutoUpdate = false; sc.add(m); return m; });
    const rakna = vis => { M.forEach((m, k) => { m.visible = vis.includes(k); m.matrixWorld.copy(km.matrixWorld); }); r.setRenderTarget(rt); r.setClearColor(0, 1); r.clear(); r.render(sc, kam); r.readRenderTargetPixels(rt, 0, 0, 960, 540, px); r.setRenderTarget(null); const n = [0, 0, 0, 0, 0]; for (let k = 0; k < px.length; k += 4) { const c = (px[k] > 99) + 2 * (px[k + 1] > 99) + 4 * (px[k + 2] > 99); if (c < 5) n[c]++; } return n; };
    return () => { const alla = rakna([0, 1, 2, 3, 4]); return Object.fromEntries(F.map(([f], k) => [f, Math.round(100 * alla[k + 1] / Math.max(1, rakna([k + 1])[k + 1]))])); }; })();
  const matt = (i, snabb) => { const M = stall(i).clone().invert(), u = {}, lok = (k, j) => { k.getVertexPosition(j, w); return w.applyMatrix4(k.matrixWorld).applyMatrix4(M); }, cm = x => +(100 * x).toFixed(1); km.skeleton.update(); kropp.skeleton.update();
    const box = (k, ix) => { let y = 9, x0 = 9, x1 = -9, z0 = 99, z1 = -99; for (const j of ix) { const p = lok(k, j); y = Math.min(y, p.y); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z - Z0); z1 = Math.max(z1, p.z - Z0); } return { over_cm: cm(y - TOPP), x_cm: [cm(x0), cm(x1)], z_cm: [cm(z0), cm(z1)] }; };
    for (const f in DELAR.fot) u['lilla ' + f] = box(km, DELAR.fot[f]); for (const f in SULA_FOT) u['rosa ' + f] = box(kropp, SULA_FOT[f]); u['lilla kropp'] = box(km, DELAR.kropp); u['lilla svans'] = box(km, DELAR.svans); u.ande_rosa_cm = cm(STEN - LANGD / 2 * Math.sin(LAGEN[i][0])); 
    kamera_(i + 3); L.grp.updateMatrixWorld(true); const s = synligt(); for (const f in s) u['lilla ' + f].syns_procent = s[f]; if (snabb) return u;
    return u; };
  window.GUNG = { q, matt };
  window.TIDER = !q.has('matt') ? {} : { FOT0: Object.fromEntries(Object.entries(L.FOT0).map(([k, p]) => [k, p.toArray().map(x => +x.toFixed(2))])), vagratt: matt(0), rosa_nere: matt(1), lilla_nere: matt(2) };
}
