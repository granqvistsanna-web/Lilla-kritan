  // ================= Ungen: mammans rigg en gång till, med andra proportioner =================
  const US = n_('us', 0.56), UH = n_('uh2', 1.55), UV = n_('uv', 0.62), UB = n_('ub', 1.15), UO = n_('uo', 1.3), KORT_ = n_('kort', 0.5);   // storlek, huvud, vingar, ben, ögon, hur mycket näbb och kam är kvar utanför huvudet
  const U = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat: (T, g) => kritKropp({ map: plattTextur(T.image) }, g), konturMat: () => { const m = konturMaterial(new THREE.Color('#8c3f24')), f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('normal * 0.0110', 'normal * ' + n_('uk', 0.011).toFixed(4)); }; return m; } });
  const UG = new THREE.Group(); UG.add(U.hel); UG.scale.setScalar(US); scen.add(UG); UG.visible = false; U.kropp.traverse(o => { o.frustumCulled = false; });
  { // näbben och kammen kortas: allt längre från huvudets mitt än R0 dras in. Samma sak på kroppen, konturen och ansiktets dekaler
    const HP = new THREE.Vector3(...U.RIGG.huvud), C0 = new THREE.Vector3(-0.01, n_('cy', 0.2), n_('cz', 0.06)), R0 = n_('r0', 0.15), v = new THREE.Vector3();
    const dra = (g, vikt, off) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).add(off); const k = vikt(v); if (k <= 0) continue; const d = v.clone().sub(C0), l = d.length(); if (l <= R0) continue; v.copy(C0).addScaledVector(d, (l + (R0 + (l - R0) * KORT_ - l) * k) / l); v.sub(off); P.setXYZ(i, v.x, v.y, v.z); } P.needsUpdate = true; };
    const hv = v => Math.abs(v.x) > 0.17 ? 0 : kl((v.y - 0.07) / 0.06);
    U.hel.updateMatrixWorld(true); dra(U.kropp.geometry, hv, new THREE.Vector3()); for (const o of U.kropp.children) if (o.isSkinnedMesh) dra(o.geometry, hv, new THREE.Vector3());
    for (const d of U.BEN.huvud.children) if (d.isMesh) { d.updateMatrix(); d.geometry.applyMatrix4(d.matrix); d.position.set(0, 0, 0); d.quaternion.identity(); d.scale.setScalar(1); dra(d.geometry, () => 1, HP);
      if (d.userData.skugga && UO !== 1) { d.geometry.computeBoundingBox(); const c = d.geometry.boundingBox.getCenter(new THREE.Vector3()); d.geometry.translate(-c.x, -c.y, -c.z); d.geometry.scale(UO, UO, UO); d.geometry.translate(c.x, c.y, c.z).translate(d.userData.n.x * 0.004, d.userData.n.y * 0.004, d.userData.n.z * 0.004); } }
    U.BEN.huvud.scale.setScalar(UH); for (const s of ['V', 'H']) { U.BEN['axel' + s].scale.setScalar(UV); U.BEN['ben' + s].scale.setScalar(UB); } U.BEN.svans.scale.setScalar(0.7);
    U.BEN.huvud.position.y -= n_('hals', 0.05); U.BEN.kropp.scale.set(n_('ubx', 1.18), n_('uby', 0.9), n_('ubx', 1.18)); U.BEN.huvud.scale.set(UH / 1.18, UH / 0.9, UH / 1.18); }   // kortare hals, knubbigare kropp (huvudet räknas tillbaka)
  const uFot = () => { UG.updateMatrixWorld(true); U.kropp.skeleton.update(); let y = 1e9; const n = U.geo.attributes.position.count; for (let i = 0; i < n; i += 3) { U.kropp.getVertexPosition(i, w); w.applyMatrix4(U.kropp.matrixWorld); y = Math.min(y, w.y); } return y; };
  const VIKT = [0.6, 0.9, 0.45, 0.8];
  function ungSta(z, y, rot, { x = 0, nick = 0, vand = 0, lut = 0, le = 0.8, oppen = 0, o = 0, glad = 0, stor = 1, vik = VIKT, blunda = 0, luta = 0.1, luft = 0 } = {}) { UG.visible = true; U.markpose({ luta }); U.vingar(...vik); U.vrid('huvud', -0.1 + nick, vand, lut); UG.rotation.order = 'YXZ'; UG.rotation.set(0, rot, 0); UG.position.set(x, 0, z); UG.position.y = y - uFot() + luft; U.mun({ le, oppen, o }); U.ogon(blunda ? 0.08 : 1, glad, stor); UG.updateMatrixWorld(true); U.syns(kam); }
  const uHuvud = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z).applyMatrix4(U.BEN.huvud.matrixWorld);

  // ================= Skalet: toppen (hatten med kritans ögon) och botten, delade i sicksack =================
  const SKAL = await (async () => { const im = new Image(); im.src = MAPP + 'bilder/agg2.png'; await im.decode(); const B = im.width, H = im.height, Y = 0.45 * H, A = 0.035 * H, N = 8;
    const kant = Array.from({ length: N + 1 }, (_, i) => [B * i / N, Y + (i % 2 ? A : -A) + 0.012 * H * Math.sin(5 * i)]);
    const del = topp => { const c = document.createElement('canvas'); c.width = B; c.height = H; const g = c.getContext('2d'); g.save(); g.beginPath(); kant.forEach(p => g.lineTo(...p)); g.lineTo(B, topp ? 0 : H); g.lineTo(0, topp ? 0 : H); g.closePath(); g.clip(); g.drawImage(im, 0, 0); g.restore();
      g.globalCompositeOperation = 'source-atop'; g.strokeStyle = '#6b4430'; g.lineWidth = 0.026 * H; g.lineJoin = 'round'; g.beginPath(); kant.forEach(p => g.lineTo(...p)); g.stroke(); g.globalCompositeOperation = 'source-over'; return c; };
    const oga = (g, x, y, s, bx = 0, by = 0) => { g.fillStyle = '#fffdf6'; g.strokeStyle = '#3a2c28'; g.lineWidth = 0.17 * s; g.beginPath(); g.ellipse(x, y, s, 1.12 * s, 0.05, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#3a2c28'; g.beginPath(); g.ellipse(x + bx * s, y + by * s, 0.5 * s, 0.58 * s, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + bx * s + 0.16 * s, y + by * s - 0.2 * s, 0.15 * s, 0, 7); g.fill(); };
    const kort_ = (c, ordn) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * AB, 2 * AA), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); m.renderOrder = ordn; m.visible = false; scen.add(m); return m; };
    const topp = del(true), g1 = topp.getContext('2d'); oga(g1, 0.36 * B, 0.28 * H, 0.085 * H, 0.2, 0.1); oga(g1, 0.62 * B, 0.28 * H, 0.085 * H, 0.2, 0.1);
    const helt = document.createElement('canvas'); helt.width = B; helt.height = H; const g2 = helt.getContext('2d'); g2.drawImage(im, 0, 0); oga(g2, 0.36 * B, 0.36 * H, 0.095 * H, -0.25, -0.25); oga(g2, 0.62 * B, 0.36 * H, 0.095 * H, -0.25, -0.25);
    const fot = document.createElement('canvas'); fot.width = B; fot.height = H; { const g = fot.getContext('2d'); g.strokeStyle = '#8c3f24'; g.fillStyle = '#e88a63'; g.lineWidth = 0.02 * H; g.lineJoin = g.lineCap = 'round';   // två ben med tre tår, bakom äggets nederkant
      for (const [x, y] of [[0.36, 0.0], [0.66, 0.0]]) { g.beginPath(); g.moveTo((x - 0.055) * B, 0.3 * H); g.lineTo((x - 0.055) * B, (0.52 + y) * H); g.bezierCurveTo((x - 0.12) * B, (0.56 + y) * H, (x - 0.08) * B, (0.62 + y) * H, (x - 0.01) * B, (0.6 + y) * H); g.bezierCurveTo((x + 0.02) * B, (0.64 + y) * H, (x + 0.09) * B, (0.635 + y) * H, (x + 0.1) * B, (0.6 + y) * H); g.bezierCurveTo((x + 0.19) * B, (0.62 + y) * H, (x + 0.2) * B, (0.54 + y) * H, (x + 0.075) * B, (0.5 + y) * H); g.lineTo((x + 0.075) * B, 0.3 * H); g.closePath(); g.fill(); g.stroke(); } }
    return { fot: kort_(fot, 2.8), topp: kort_(topp, 3), botten: kort_(del(false), 2.9), helt: kort_(helt, 3) }; })();
  const stallKort = (m, p, rz = 0, s = 1) => { m.visible = true; m.position.copy(p); m.quaternion.copy(kam.quaternion); m.rotateZ(rz); m.scale.setScalar(s); };

  // ================= Bilderna =================
  U.kropp.traverse(o => { if (o.isSkinnedMesh) SKINN.push(o); }); SC.length = STEG.length = JPASS.length = STN.length = MARKEN.length = MALIN.length = 0; RING_T = 1e9;
  const bild = (kamera, f) => SC.push({ a: SC.length, b: SC.length + 1, kam: [[SC.length, kamera]], f: t => { UG.visible = false; skU.visible = false; for (const k in SKAL) SKAL[k].visible = false; f(t); }, alla: 1 });
  scen.traverse(o => { if (o.isSprite) o.material.depthTest = true; });   // grästuvorna ritas annars över ansiktet
  const skU = skuggaF.clone(); skU.material = skuggaF.material.clone(); skU.scale.multiplyScalar(0.42); skU.visible = false; scen.add(skU); const skugga = (z, x = 0) => { skU.visible = true; skU.material.opacity = SKA0; skU.position.set(x, 0.004, z); };
  const UZ = n_('uz', -5.5), tom = () => utanRosa(), FRAM = new THREE.Vector3(-0.06, 0, 0), vp = (x, y, z) => new THREE.Vector3(x, y, z);
  // 0: ungen ensam, slår ut vingarna som mamman
  bild(K(0.36, UZ, 1.15, 0.06), t => { tom(); skugga(UZ); ungSta(UZ, 0, n_('r1', -0.75), { le: 1, oppen: 0.5, vik: [0.15, 0.05, 0, 0] }); });
  // 1: ungen har klättrat upp på bokanten, mamman tittar ner
  bild(K(n_('by', 3.2), BO.z - 0.75, n_('bh', 2.9)), t => { utanRosa(); flygSta(MSZ, MSITT.y, MROT, { ...MSITT, nick: 0.3, le: 1, glad: 0 }); iBo(1, t); iBo(2, t); ungSta(BO.z - n_('uz1', 1.22), BO.kant - n_('uy1', 0.12), n_('r2', -0.45), { x: -1.05, nick: -0.45, le: 1, oppen: 0.4, vik: [0.15, 0.05, 0, 0] }); });
  // 2: nos mot näbb, med hatten
  bild(K(0.72, UZ + 0.25, 2.1, 0.05), t => { rosaP(t, { z: UZ - 1.0, putt: 1, nick: n_('rn', -16), vand: 24 }); UT.glad = 0.8; UT.leende = 1; const N = nosen(); skugga(N.z + n_('uav', 0.27)); ungSta(N.z + n_('uav', 0.27), 0, MROT, { nick: -0.35, le: 1, vik: [0.4, 0.4, 0.2, 0.3] }); const h = uHuvud(0, n_('hty', 0.335), n_('htz', -0.02)); stallKort(SKAL.topp, h.add(vp(-0.3, 0, 0)), n_('htr', 0.1), n_('hts', 0.72)); });
  // 3: ägget med fötter och ögon möter rosa dinon
  bild(K(0.72, UZ + 0.25, 2.1, 0.05), t => { rosaP(t, { z: UZ - 1.0, putt: 1, nick: -22, vand: 24 }); UT.leende = 1; const N = nosen(), z = N.z + 0.42; skugga(z); stallKort(SKAL.helt, vp(0, AA + 0.09, z), -0.06); stallKort(SKAL.fot, vp(0.01, 0.02 + n_('fy', 0.05), z)); });
  // 4: toppen har lyft, ungen tittar upp ur skalet
  bild(K(0.42, UZ, 1.25, 0.06), t => { tom(); skugga(UZ); ungSta(UZ, n_('sy', 0.02), -0.6, { le: 1, oppen: 0.4 }); stallKort(SKAL.botten, vp(-0.3, AA, UZ), 0, 1.0); const h = uHuvud(0, n_('hty', 0.335), n_('htz', -0.02)); stallKort(SKAL.topp, h.add(vp(-0.25, 0, 0)), -0.16, n_('hts', 0.72)); });
  window.DURATION = SC.length; window.LJUD = [];
