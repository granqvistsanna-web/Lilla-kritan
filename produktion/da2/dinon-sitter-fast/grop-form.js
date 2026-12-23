// Gropens form och liv (Sanna 23/12: "make the grop a bit more oragnic shape and less bed of head", "ad dmore charm and personality and story").
// Kopia av grop-prov.js med ny form: &form=org (ojämn, grävd grop, standard) eller &form=fot (fotspåret efter en jättedino: häl mot lilla dinon, tre tår bakom rosa dinon).
// Runt kanten: bar jord, småstenar, blommor; i väggen: rötter. Laddas av grop-form.html (render.mjs … --sida grop-form.html), bilderna i stills/grop-form/.
// Dinoland 2: prov av gropen i avsnitt 1:s scen. Körs sist i scenens modul (se index.html), så scenens egna namn (hel, LILLA, mark, kam …) gäller här.
// Bildens nummer är tiden: 0 A botten · 1 A på stockarna · 2 B botten · 3 B stocktrappan.   A = kanten gömmer, B = genomskärning.
// 4–7 är A med en kamera som visar gropens insida (Sanna 23/12: "but camera angle can show inside"):
// 4 från lilla dinons ände, ner på rosa dinon · 5 snett från lilla dinons sida, stocktrappan · 6 högt från sidan (38°), stocktrappan · 7 lägre från sidan (30°), botten · 8 snett bakifrån rosa dinon, stocktrappan med ändträet mot kameran.
// Provat och struket: bakom rosa dinon längs gropen (bara ryggen syns) och nerifrån gropen (kameran får inte plats bakom henne).
// Bara stillbilder: jorden och stockarna är ritade i kod som platshållare, inte Flow-kort.
{ const Z0 = +(q.get('gz') ?? -9), A = 2.0, B = 0.75, D = +(q.get('djup') ?? 1.0), K = 0.9, XC = -0.42, N = 96, TB = 122 /* lilla dinon står lugnt på marken i avsnitt 1 */, s0 = window.seek;
  let fro = 5; const slump = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
  const duk = (w, h, rita) => { const c = document.createElement('canvas'); c.width = w; c.height = h; rita(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
  // jorden: 8 × 4 m per ruta. Gräskant överst, mörk matjord, ljusare jord under, fläckar som ängens och några småstenar
  const JM = [8, 4], jord = duk(1024, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9c6b45'); gr.addColorStop(0.5, '#8a5c3b'); gr.addColorStop(1, '#75492f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.filter = 'blur(2px)';
    for (let i = 0; i < 120; i++) { const x = slump() * w, y = slump() * h, rx = 50 + 130 * slump(), ry = 5 + 9 * slump(); g.fillStyle = slump() < 0.5 ? 'rgba(170,122,82,0.3)' : 'rgba(108,70,45,0.3)';
      for (const dx of [-w, 0, w]) { g.beginPath(); g.ellipse(x + dx, y, rx, ry, 0, 0, 2 * Math.PI); g.fill(); } }
    g.filter = 'blur(3px)'; g.fillStyle = 'rgba(84,52,34,0.75)'; g.beginPath(); g.moveTo(0, 0);   // matjorden, 0,3 m
    for (let x = 0; x <= w; x += 16) g.lineTo(x, h * 0.075 + 9 * Math.sin(x / w * 2 * Math.PI * 5) + 5 * Math.sin(x / w * 2 * Math.PI * 13)); g.lineTo(w, 0); g.fill();
    g.filter = 'blur(1px)';
    for (let i = 0; i < 12; i++) { const x = slump() * w, y = (0.12 + 0.85 * slump()) * h, rx = 4 + 6 * slump(); g.fillStyle = slump() < 0.5 ? '#b7a283' : '#a89474'; g.beginPath(); g.ellipse(x, y, rx, rx * 1.5, slump() * 3, 0, 2 * Math.PI); g.fill(); }
    g.filter = 'none'; g.fillStyle = '#7d9f55'; g.beginPath(); g.moveTo(0, 0);   // gräskanten, ca 7 cm, med tuvor som hänger ner
    for (let x = 0; x <= w; x += 6) g.lineTo(x, h * 0.016 + 7 * Math.abs(Math.sin(x / w * 2 * Math.PI * 23)) + 4 * Math.sin(x / w * 2 * Math.PI * 7)); g.lineTo(w, 0); g.fill(); });
  jord.repeat.set(1, 1);
  // gropens form: en rundad rektangel (superellips), så att stockarna får plats ända ut i ändarna
  const FORM = q.get('form') ?? 'org', pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  const FOT = [[0, 0.75, 1.2], [0, -0.3, 1.05], [-0.75, -1.5, 0.6], [0, -1.9, 0.62], [0.75, -1.5, 0.6]];   // fotspåret: [x, z, radie], hälen mot lilla dinon
  const P = (th, k = 1) => { const c = Math.cos(th), s = Math.sin(th);   // [x, z − Z0]; sin > 0 är änden mot lilla dinon och stockarna
    if (FORM === 'fot') { let rr = 0; for (const [cx, cz, R] of FOT) { const b = c * cx + s * cz, d = b * b - (cx * cx + cz * cz - R * R); if (d >= 0) rr = Math.max(rr, b + Math.sqrt(d)); } return [k * rr * c, k * rr * s]; }   // ytterkanten av hälen, trampdynan och tre runda tår
    const m = 1 + 0.11 * Math.sin(2 * th + 0.7) + 0.09 * Math.sin(3 * th + 2.1) + 0.05 * Math.sin(5 * th + 0.3);   // ojämn kant, bredare mot stockarna
    const zz = pw(s, 0.68) * (1 + 0.04 * Math.sin(4 * th + 1)); return [B * k * pw(c, 0.68) * m * (1 + 0.25 * s) + 0.18 * k * Math.sin(1.4 * zz + 0.3), A * k * zz]; };   // päronform med en svag böj, inga raka långsidor
  const KB = th => K * (1 + 0.05 * Math.sin(3 * th + 1.3));   // väggen lutar olika mycket runt om
  const skal = (() => { const p = [], uv = [], ix = [], OMK = 9.5 / JM[0];
    for (let i = 0; i <= N; i++) { const th = Math.PI + i / N * 2 * Math.PI, [x, z] = P(th), [xb, zb] = P(th, KB(th)); p.push(x, 0, Z0 + z, xb, -D, Z0 + zb); uv.push(i / N * OMK, 1, i / N * OMK, 1 - D / JM[1]);
      if (i < N) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; })();
  const snitt = new THREE.Plane(new THREE.Vector3(1, 0, 0), -XC), vagg = new THREE.Mesh(skal, new THREE.MeshBasicMaterial({ map: jord, side: THREE.DoubleSide })); scen.add(vagg);
  const botten = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(Array.from({ length: N }, (_, i) => new THREE.Vector2(...P(i / N * 2 * Math.PI, KB(i / N * 2 * Math.PI))))), 1), new THREE.MeshBasicMaterial({ color: '#6b4630', side: THREE.DoubleSide }));
  botten.rotation.x = Math.PI / 2; botten.position.set(0, -D, Z0); scen.add(botten);   // formens y → världens z
  // marken med hål. I markens eget plan är y = −z. A: hela ängen med ett hål. B: ängen bara bortom snittet x = XC, med gropens bortre del som ett hack
  const punkter = (a, b, n = N) => Array.from({ length: n + 1 }, (_, i) => { const [x, z] = P(a + (b - a) * i / n); return new THREE.Vector2(x, -(Z0 + z)); });
  const R = 2000, markA = (() => { const f = new THREE.Shape([[-R, -R], [R, -R], [R, R], [-R, R]].map(p => new THREE.Vector2(...p))); f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1))); return new THREE.ShapeGeometry(f); })();
  const TH1 = Math.acos(-((XC / B) ** 2)), markB = new THREE.ShapeGeometry(new THREE.Shape([[XC, -R], [R, -R], [R, R], [XC, R]].map(p => new THREE.Vector2(...p)).concat(punkter(-TH1, TH1).sort((a, b) => b.y - a.y))));
  const ytor = [mark]; scen.traverse(o => { if (o.material?.isShadowMaterial) ytor.push(o); }); const GEO0 = ytor.map(o => o.geometry), REP0 = mark.material.map.repeat.clone();
  // B: jordväggen i snittet, med gropen som ett hack. Formens x = −z
  const halv = k => A * k * Math.sqrt(Math.sin(Math.acos(-((XC / (B * k)) ** 2)))), aT = halv(1), aB = halv(K);
  const vaggB = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-60, -6], [60, -6], [60, 0], [aT, 0], [aB, -D], [-aB, -D], [-aT, 0], [-60, 0]].map(([x, y]) => new THREE.Vector2(x - Z0, y)))), new THREE.MeshBasicMaterial({ map: jord.clone(), side: THREE.DoubleSide }));
  vaggB.material.map.repeat.set(1 / JM[0], 1 / JM[1]); vaggB.rotation.y = Math.PI / 2; vaggB.position.x = XC; scen.add(vaggB);
  // stockarna: liten, större, jättestock. De ligger tvärs över gropen med ändträet mot kameran och rullar längs z; den lilla rullar längst
  const tra = duk(256, 256, (g, w) => { g.fillStyle = '#e2bb80'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b98a52'; g.lineWidth = 5; for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(w / 2 + 4, w / 2 - 3, i * 20, i * 19, 0.3, 0, 2 * Math.PI); g.stroke(); } g.lineWidth = 12; g.strokeStyle = '#7b4f30'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, 2 * Math.PI); g.stroke(); });
  const RAD = [0.17, 0.31, 0.45], ZV = Z0 + P(Math.PI / 2, KB(Math.PI / 2))[1] - 0.04, ZS = [0, 0, ZV - RAD[2]]; ZS[1] = ZS[2] - 2 * Math.sqrt(RAD[2] * RAD[1]); ZS[0] = ZS[1] - 2 * Math.sqrt(RAD[1] * RAD[0]);
  const STOCK = RAD.map((rad, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, 0.9, 40), [new THREE.MeshBasicMaterial({ color: ['#96673f', '#8c5e3a', '#835736'][i] }), new THREE.MeshBasicMaterial({ map: tra }), new THREE.MeshBasicMaterial({ map: tra })]);
    m.rotation.z = Math.PI / 2; m.rotation.x = i * 1.3; m.position.set(XC + 0.03 + 0.45, -D + rad, ZS[i]); scen.add(m); return m; });
  // bar jord runt kanten, i två ringar så att den tonar ut i gräset. Ligger i markens plan med polygonOffset, som scenens skuggor
  const ring = (ut, farg, op) => { const f = new THREE.Shape(Array.from({ length: N }, (_, i) => { const th = i / N * 2 * Math.PI, [x, z] = P(th), k = 1 + ut * (1 + 0.5 * Math.sin(4 * th + 2) + 0.35 * Math.sin(7 * th)); return new THREE.Vector2(x * k, -(Z0 + z * k)); }));
    f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1))); const m = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ color: farg, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.002; scen.add(m); return m; };
  ring(0.2, '#8fa862', 0.6); ring(0.11, '#a17a52', 0.9);
  const kant = (th, ut) => { const [x, z] = P(th); return new THREE.Vector3(x * (1 + ut), 0, Z0 + z * (1 + ut)); };
  // småstenar på den bara jorden
  for (const [th, s] of [[0.4, 0.06], [1.25, 0.045], [2.0, 0.065], [-0.9, 0.05], [3.0, 0.05]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 10), new THREE.MeshBasicMaterial({ color: slump() < 0.5 ? '#b9ab95' : '#a89a84' }));
    m.scale.set(1.3, 0.55, 1); m.position.copy(kant(th, 0.07)); m.position.y = s * 0.3; scen.add(m); }
  // rötter ur väggen på bortre sidan
  for (const [th, djup, l] of [[0.5, 0.25, 0.4], [-0.45, 0.42, 0.32]]) { const [x, z] = P(th), [xb, zb] = P(th, KB(th)), u = djup / D, p = new THREE.Vector3(x + (xb - x) * u, -djup, Z0 + z + (zb - z) * u);
    const kurva = new THREE.CatmullRomCurve3([p.clone().add(new THREE.Vector3(0.08, 0.03, 0)), p, p.clone().add(new THREE.Vector3(-l * 0.55, -0.03, 0.1)), p.clone().add(new THREE.Vector3(-l * 0.9, -0.18, 0.2)), p.clone().add(new THREE.Vector3(-l * 0.85, -0.36, 0.14))]);
    scen.add(new THREE.Mesh(new THREE.TubeGeometry(kurva, 16, 0.024, 8), new THREE.MeshBasicMaterial({ color: '#b48d63' }))); }
  // blommor vid kanten, på bortre sidan och i ändarna (inte framför kameran)
  const blomma = farg => duk(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#6f9149'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2, h - 4); g.quadraticCurveTo(w / 2 - 14, h * 0.6, w / 2, h * 0.3); g.stroke();
    g.fillStyle = '#7da055'; g.beginPath(); g.ellipse(w / 2 + 16, h * 0.68, 18, 8, -0.6, 0, 2 * Math.PI); g.fill();
    g.fillStyle = farg; for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * Math.PI - 0.3; g.beginPath(); g.ellipse(w / 2 + 24 * Math.cos(a), h * 0.3 + 24 * Math.sin(a), 20, 15, a, 0, 2 * Math.PI); g.fill(); }
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, h * 0.3, 13, 0, 2 * Math.PI); g.fill(); });
  for (const [th, ut, farg, st] of [[0.15, 0.3, '#fffdf6', 0.55], [0.8, 0.26, '#f6a8c8', 0.46], [-0.7, 0.3, '#fffdf6', 0.5], [-1.7, 0.24, '#f6a8c8', 0.52], [2.2, 0.34, '#fffdf6', 0.44]]) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: blomma(farg), transparent: true, depthWrite: false })); m.scale.set(st * 0.5, st, 1); m.center.set(0.5, 0.02); m.position.copy(kant(th, ut)); m.userData.blomma = true; scen.add(m); }
  r.localClippingEnabled = true;

  window.DURATION = 10;
  window.seek = async v => { const n = Math.round(v), GB = n === 2 || n === 3, trappa = [1, 3, 5, 6, 8].includes(n);
    await s0(TB);
    ytor.forEach((o, i) => { o.geometry = GB ? markB : markA; }); mark.material.map.repeat.set(1 / 16, 1 / 16);
    vaggB.visible = GB; for (const o of scen.children) if (o.isSprite && !o.userData.blomma) o.visible = Math.hypot(o.position.x / 1.5, (o.position.z - Z0) / 3) > 1;   /* B: tuvorna framför snittet står i luften */ vagg.material.clippingPlanes = botten.material.clippingPlanes = GB ? [snitt] : null; STOCK.forEach(s => { s.visible = trappa; });
    // rosa dinon: i vila, på botten eller med bakfötterna på stock två och framfötterna på jättestocken
    vila();
    if (trappa) { stallPa((ZS[1] + ZS[2]) / 2 + (+(q.get('rz') ?? -0.1)), -D + 2 * RAD[1]); resa(+(q.get('resa') ?? 0.36)); } else stallPa(Z0 - 0.35, -D);
    // lilla dinon på kanten, vänd mot gropen
    const L = LILLA; L.grp.visible = L.skugga.visible = true; L.grp.rotation.set(0, Math.PI, 0); L.grp.scale.setScalar(1); L.grp.position.set(0, 0.02, Z0 + A + (+(q.get('lz') ?? 0.75))); L.grp.updateMatrixWorld(true);
    for (let i = 0; i < 2; i++) { sikta(lillaOgon(), 1); lillaSikta(nosen(), 1); }
    hel.updateMatrixWorld(true);
    const dir = (GB ? new THREE.Vector3(-1, 0.02, 0.1) : new THREE.Vector3(-1, KAM_Y, 0.2)).normalize()   /* nästan från sidan: lilla dinon står närmast kameran och blir annars för stor */, mal = new THREE.Vector3(0, GB ? -0.2 : 0.4, Z0 + 0.75), bred = +(q.get('bred') ?? 4.4);
    kam.position.copy(mal).addScaledVector(dir, bred / (2 * Math.tan(15 * Math.PI / 180))); kam.lookAt(mal); kam.clearViewOffset(); kam.updateMatrixWorld();
    // egna vinklar: [kamerans plats, vad den tittar på]. Längs gropen syns botten redan vid 17–30° lutning, från sidan krävs över 40°
    const EGEN = { 4: [[-1.6, 1.8, Z0 + 3.0], [0, -0.35, Z0 - 0.2]], 5: [[-3.4, 2.8, Z0 + 4.6], [0, -0.45, Z0 + 0.7]], 6: [[-5.0, 3.9, Z0 + 1.7], [0, -0.15, Z0 + 1.0]], 7: [[-5.4, 3.0, Z0 + 1.7], [0, -0.1, Z0 + 1.0]], 8: [[-2.9, 2.3, Z0 - 3.0], [0.1, -0.35, Z0 + 1.1]], 9: [[-6.4, 4.7, Z0 + 0.7], [0, -0.1, Z0 - 0.1]] }[n];   // 9: översikt, 36°
    if (EGEN) { kam.position.set(...EGEN[0]); kam.lookAt(new THREE.Vector3(...EGEN[1])); kam.updateMatrixWorld(); }
    skuggaF.position.set(0, -D + 0.003, hel.position.z); sol.position.copy(hel.position).add(SOL_OFF); sol.target.position.copy(hel.position); sol.target.updateMatrixWorld();
    scen.onBeforeRender = () => {}; vandKort(); r.render(scen, kam); ctx.clearRect(0, 0, W, H); ansikte(); ansikteLilla();
  };
}
