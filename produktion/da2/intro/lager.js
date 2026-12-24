// Dinorna till introts varianter, var och en ensam på genomskinlig botten. Körs av lager.mjs sist i avsnitt 2:s frusna scen (../dinon-sitter-fast/bas.html), som ger rosa dinons rigg, ansikte och kritlook.
// window.LAGER_BILD(vem, t) ställer figuren och kameran och ger en PNG; ankaret (rosa: marken mitt under kroppen, flygdinon: kroppens mitt) ligger alltid på samma ställe i bilden: window.ANKARE.
{ const PI = Math.PI, SLAG = 0.51, w = new THREE.Vector3();   // jinglens slag (dino-jingel-b)
  // ---- rosa dinon går: foten planteras i marken och benet räknas efter den (gaRosa i ../dinon-vill-bada/film.js, på plan mark). En cykel = två slag. Steget är lika långt som i avsnitt 3 (0,27 m per cykel): längre steg spretade och hon såg nedsjunken ut
  const vinkR = v => Math.atan2(v.z, -v.y), vridX = (n, a) => { const b = BEN[n], P = b.parent.getWorldQuaternion(new THREE.Quaternion()), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a); b.quaternion.premultiply(P.clone().invert().multiply(Q).multiply(P)); hel.updateMatrixWorld(true); };
  const mark = () => { hel.position.y = 0; hel.updateMatrixWorld(true); hel.position.y -= lagstaSula(); hel.updateMatrixWorld(true); };
  vila(); hel.rotation.set(0, 0, 0); mark(); const FOT = Object.fromEntries(BENEN.map(b => [b[2], VARLD(BEN[b[2]]).clone()])), PER = 2 * SLAG, FART = window.GANGFART = 0.27, zf = t => FART * t;
  function rosa(t) { vila(); hel.rotation.set(0, 0, 0); hel.position.set(0, 0, zf(t)); const s = Math.sin(2 * PI * t / PER), s2 = Math.sin(4 * PI * t / PER);
    DEL(-7 + 1.5 * s2, 38 - 24 + 2 * s, 1.5 * s); ['tail_01', 'tail3', 'tail4', 'tail_04'].forEach((n, i) => vrid(n, 0, 5 * RG * Math.sin(2 * PI * t / PER - 0.5 * i), 0)); mark();
    hel.position.y -= 0.008 + 0.006 * Math.cos(4 * PI * t / PER); hel.updateMatrixWorld(true);
    for (const [o, n, f, p] of BENEN) { const q2 = t / PER + p, c = Math.floor(q2), del = q2 - c, F = FOT[f], S = 0.66, plant = c => zf((c - p + 0.33) * PER); let z = plant(c), l = 0, rull = 0;
      if (del > S) { const u = (del - S) / (1 - S), z1 = plant(c + 1); l = 0.09 * Math.sin(PI * u); rull = 0.35 * Math.sin(PI * u); z += (z1 - z) * mjukk(u); }
      const h = VARLD(BEN[o]).clone(), k0 = VARLD(BEN[n]).clone(), t0 = VARLD(BEN[f]).clone(), l1 = Math.hypot(k0.y - h.y, k0.z - h.z), l2 = Math.hypot(t0.y - k0.y, t0.z - k0.z), R = 0.985 * (l1 + l2), dz = z + F.z - h.z; let my = F.y + l; if (Math.abs(dz) < R) my = Math.max(my, h.y - Math.sqrt(R * R - dz * dz));
      const d = new THREE.Vector3(0, my - h.y, dz), dist = Math.min(R, Math.max(Math.abs(l1 - l2) + 1e-3, d.length())), alfa = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)))), sida = Math.sign(vinkR(k0.clone().sub(h)) - vinkR(t0.clone().sub(h))) || 1, a1 = -(vinkR(d) + sida * alfa - vinkR(k0.clone().sub(h)));
      vridX(o, a1); const k1 = VARLD(BEN[n]).clone(), t1 = VARLD(BEN[f]).clone(), a2 = -(vinkR(new THREE.Vector3(0, h.y + d.y / d.length() * dist, h.z + d.z / d.length() * dist).sub(k1)) - vinkR(t1.sub(k1))); vridX(n, a2); vridX(f, -(a1 + a2) + rull); }
    for (const k in UT) UT[k] = 0; UT.leende = 0.8; blink = t > 1.45 && t < 1.58 ? 1 : 0; }

  // ---- flygdinon: riggen ur ../dinon-och-flygdinon/flygdino.js med materialen ur dess prov.js. Ett lugnt vingslag på två slag, vingen snabbare ner än upp
  const { skapaFlygdino } = await import('../dinon-och-flygdinon/flygdino.js'), { DecalGeometry } = await import('three/addons/geometries/DecalGeometry.js');
  const F = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat: (T, g) => kritKropp({ map: plattTextur(T.image) }, g), konturMat: () => konturMaterial(new THREE.Color('#8c3f24')) });
  const FG = new THREE.Group(); FG.add(F.hel); scen.add(FG); F.kropp.frustumCulled = false; F.kropp.children.forEach(o => { o.frustumCulled = false; });
  const FL = window.FLYGLAGE = { rot: -0.28, bank: -0.15, luta: 0.75, vinge: 0.14, ner: -0.1 };
  function flyg(t) { const f = 2 * PI * t / (2 * SLAG), s = Math.sin(f + 0.35 * Math.sin(f)); F.flygpose({ luta: FL.luta + 0.03 * Math.cos(f), nick: -0.62 + 0.04 * Math.cos(f - 0.5), vinge: FL.vinge + 0.36 * s, hand: 0.05 + 0.2 * Math.sin(f - 0.8) });
    FG.rotation.order = 'YXZ'; FG.rotation.set(0, PI * FL.rot, FL.bank); FG.position.set(0, -0.035 * Math.cos(f - 0.6), 0); F.mun({ le: 1, oppen: 0 }); F.ogon(t > 2.6 && t < 2.73 ? 0 : 1, 0); }

  // ---- kameran: långt bort med liten vinkel (nästan utan perspektiv), snett uppifrån som dalen
  const VEM = { rosa: { grupp: hel, stall: rosa, mitt: t => [0, 0.78, zf(t)], hojd: 2.3, ner: 0.1, ank: t => [0, 0, zf(t)] }, flyg: { grupp: FG, stall: flyg, mitt: () => [0, 0, 0], hojd: 2.3, get ner() { return FL.ner; }, ank: () => [0, 0, 0] } };
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g2 = c.getContext('2d'); g2.filter = r.domElement.style.filter;   // samma färgfilter som filmen (&ljus)
  scen.background = null; scen.fog = null; r.setClearColor(0x000000, 0); scen.onBeforeRender = () => {}; r.shadowMap.enabled = false;
  window.LAGER_BILD = (vem, t) => { const V = VEM[vem], m = new THREE.Vector3(...V.mitt(t)), AV = 14; V.stall(t); kam.clearViewOffset(); kam.zoom = 1; kam.near = 1; kam.far = 40; kam.fov = 2 * Math.atan(V.hojd / 2 / AV) / RG; kam.updateProjectionMatrix();
    kam.position.copy(m).add(new THREE.Vector3(-Math.cos(V.ner), Math.sin(V.ner), 0).multiplyScalar(AV)); kam.lookAt(m); kam.updateMatrixWorld(true); for (const o of scen.children) o.visible = o === V.grupp || !!o.isLight; if (vem === 'flyg') F.syns(kam);
    scen.updateMatrixWorld(true); r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (vem === 'rosa') ansikte(); g2.clearRect(0, 0, W, H); g2.drawImage(r.domElement, 0, 0); if (vem === 'rosa') g2.drawImage(lager2d, 0, 0);
    w.set(...V.ank(t)).project(kam); window.ANKARE = [(w.x + 1) / 2 * W, (1 - w.y) / 2 * H, H / V.hojd]; return c.toDataURL('image/png'); };
  window.KLAR = true; }
