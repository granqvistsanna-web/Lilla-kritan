// Dinoland 3: stillbildsprov av gömställena. Körs sist i bas.html:s modul (se prov.html), så scenens egna namn (hel, LILLA, kam …) gäller.
// Tiden = bilden: 0 hukposen i högt gräs · 1 samma pose utan gräs · 2 lilla dinon duckad bakom den lilla busken · 3 samma pose utan buske · 4 rosa dinons huvud bakom den lilla
// 5 rosa dinon bakom den större · 6 rosa dinon bakom jättebusken · 7 alla tre buskarna med dinorna gömda som 3:04 · 8 buskarna bredvid dinorna i vila (storlekarna) · 9 båda bakom jättebusken, en svans på varsin sida (3:25)
// manus 2: 10 ögonen ovanför den större busken (1:56) · 11 samma med lilla dinon på andra sidan · 12 båda vid stammen, rosa dinon tittar fram ovanför lillas huvud (0:17) · 13 samma, lilla bakifrån · 14 huvudet mot löven (2:32) · 15 två huvuden (3:29)
// &lucka=1.6 är avståndet mellan buskarna
// Buskarna är ritade i kod som platshållare, inte Flow-kort. Dinorna tittar åt +z (höger i bild), kameran står på −x.
{ const PI = Math.PI, LS = 0.84 /* som avsnitt 2 */, n_ = (k, d) => +(q.get(k) ?? d), L = LILLA, w = new THREE.Vector3();
  L.S *= LS; for (const n in L.FOT0) L.FOT0[n].multiplyScalar(LS); L.skugga.scale.setScalar(LS);
  for (const k of KORT.slice(1)) k.visible = false; KORT_SKUGGOR.forEach((m, i) => { if (i < 3) m.visible = false; }); for (const F of FLER) F.m.visible = F.sk.visible = false; if (TROLL) TROLL.grupp.visible = false;
  for (const k of [KORT[0], window.KLASE_KORT]) if (k) k.position.x += 3;   // palmen bakom raden
  for (const o of scen.children) if (o.isSprite && Math.abs(o.position.x) < 2) o.visible = false;
  const ZP = KORT[0].position.z;

  // ---- buskarna: [bredd, höjd, mitt z]. &b1=1.2,0.8 osv. ändrar måtten ----
  const M = [[1.4, 0.85], [2.3, 1.0], [2.8, 1.9]].map((d, i) => q.get(`b${i + 1}`)?.split(',').map(Number) ?? d), GL = n_('lucka', 1.6), BZ = [ZP + 1.5 + M[0][0] / 2], BX = -0.62; for (const i of [1, 2]) BZ[i] = BZ[i - 1] + M[i - 1][0] / 2 + GL + M[i][0] / 2;
  const buskBild = (b, h, fro) => { const sl = () => (fro = (fro * 16807) % 2147483647) / 2147483647, m = 460, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = b * m; c.height = h * m; const W_ = c.width, H_ = c.height;
    const lob = []; const n = Math.round(5 + 3.2 * b); for (let i = 0; i <= n; i++) { const a = PI * i / n, r0 = m * (0.15 + 0.06 * sl()) * Math.min(1.35, 0.75 + 0.35 * h); lob.push([W_ / 2 - (W_ / 2 - r0 - 8) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.62, H_ - r0 - (H_ - 2 * r0 - 8) * Math.sin(a) ** 0.62, r0]); }
    const form = (d, f) => { g.fillStyle = f; g.beginPath(); for (const [x, y, r0] of lob) { g.moveTo(x + r0 + d, y); g.arc(x, y, r0 + d, 0, 2 * PI); } g.fill(); g.beginPath(); lob.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); g.beginPath(); for (let x = lob[0][0]; x <= lob.at(-1)[0]; x += m * 0.13) { g.rect(x - m * 0.07, H_ * 0.45, m * 0.14, H_ * 0.55 - m * 0.1); const r1 = m * (0.1 + 0.025 * Math.sin(9 * x)); g.moveTo(x + r1 + d, H_ - r1 - 7); g.arc(x, H_ - r1 - 7, r1 + d, 0, 2 * PI); } g.fill(); };
    form(6, '#2f5f3a'); form(0, '#4f8f4c'); g.globalCompositeOperation = 'source-atop';
    const gr = g.createLinearGradient(0, 0, W_ * 0.35, H_); gr.addColorStop(0, 'rgba(150,196,96,0.55)'); gr.addColorStop(0.5, 'rgba(80,140,76,0)'); gr.addColorStop(1, 'rgba(34,82,52,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, W_, H_);
    for (let i = 0; i < 330 * b * h; i++) { const x = W_ * sl(), y = H_ * sl(), l = 20 + 18 * sl(), a = Math.atan2(y - H_ * 1.1, x - W_ / 2) + 1.3 * (sl() - 0.5), ljus = sl() < 0.75 - 0.5 * y / H_;   // bladen pekar utåt
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ljus ? 'rgba(146,196,98,0.75)' : 'rgba(44,98,58,0.55)'; g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -l * 0.62, l, 0); g.quadraticCurveTo(0, l * 0.62, -l, 0); g.fill(); g.strokeStyle = 'rgba(38,84,50,0.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-l * 0.8, 0); g.lineTo(l * 0.8, 0); g.stroke(); g.restore(); }
    for (let i = 0; i < 9000 * b * h; i++) { g.fillStyle = sl() < 0.5 ? 'rgba(236,246,196,0.16)' : 'rgba(24,60,36,0.14)'; g.fillRect(W_ * sl(), H_ * sl(), 2.5, 2.5); } return c; };
  const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
  const BUSK = M.map(([b, h], i) => { const g = new THREE.PlaneGeometry(b, h); g.translate(0, h / 2 - 0.03, 0); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(buskBild(b, h, 17 + 8 * i)), transparent: true, depthWrite: false, fog: false })); m.position.set(BX, 0, BZ[i]); m.renderOrder = 60;   /* efter dinorna, som ritas sent */ m.userData = { b, h, y0: -0.03 }; scen.add(m);
    const s = m.userData.sk = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), KORT_SKUGGOR[0].material.clone()); s.rotation.x = -PI / 2; s.scale.set(0.9, b * 1.25, 1); s.position.set(BX, 0.003, BZ[i]); s.renderOrder = 0.5; scen.add(s); return m; });
  // ---- det höga gräset: ängens egna krittuvor, större och tätt i två rader framför och en bakom ----
  const GZ = ZP + 4.5, GH = n_('gras', 0.88), GR = [], gt = await Promise.all([1, 2, 3, 4, 5, 6].map(i => new THREE.TextureLoader().loadAsync(`kritig/gras-${i}.png`))); gt.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  { let fro = 7; const sl = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
    for (const [x, steg, k, o] of [[0.62, 0.2, 1, 0.9], [-0.6, 0.08, 1, 60], [-0.8, 0.09, 0.88, 61], [-1.0, 0.14, 0.6, 62]]) for (let z = -1.75; z <= 1.75; z += steg) { const h = GH * k * (0.85 + 0.3 * sl()) * (1 - 0.35 * Math.abs(z / 1.75) ** 4), b = h * 1.5, s = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt[Math.floor(6 * sl())], color: new THREE.Color().setRGB(1.15, 1.5, 1.05), transparent: true, depthWrite: false })); s.scale.set(b, h, 1); s.center.set(0.5, 0.04); s.position.set(x - 0.16 * sl(), 0, GZ + z + 0.06 * sl()); s.renderOrder = o; s.userData = { b, h, y0: -0.04 * h }; scen.add(s); GR.push(s); } }

  // ---- poserna ----
  const allaIx = k => [...Array(k.geometry.attributes.position.count).keys()].filter(i => i % 3 === 0), RI = allaIx(kropp), LI = allaIx(L.km[0]);
  // syn: måtten i buskens plan, sett från kameran (det som ligger längre bort flyttas in mot bildens mitt)
  const lada = (k, ix, syn = false) => { k.skeleton.update(); const u = { z: [99, -99], y: [99, -99], x: [99, -99] }; for (const i of ix) { k.getVertexPosition(i, w); w.applyMatrix4(k.matrixWorld); if (syn) { const f = (BX - kam.position.x) / (w.x - kam.position.x); w.y = kam.position.y + (w.y - kam.position.y) * f; w.z = kam.position.z + (w.z - kam.position.z) * f; } for (const a of 'xyz') { u[a][0] = Math.min(u[a][0], w[a]); u[a][1] = Math.max(u[a][1], w[a]); } } return u; };
  const ner = () => { hel.updateMatrixWorld(true); hel.position.y -= lada(kropp, RI).y[0] - KANT; hel.updateMatrixWorld(true); };   // hela huden på marken, inte bara sulorna
  const skR = z => { skuggaF.visible = true; skuggaF.position.set(0, 0.004, z); };
  // huk 0…1 = riggtestets vika-läge (fram övre 35, knä 85, bak övre −55, has 100): innanför gränserna. nick = halsen ner, högst 45
  function rosa(z, { huk = 0, fram = huk, nick = 0, vand = 0, brost = 0, tip = 0, rot = 0, x = 0, svans = [0, 0] } = {}) { vila(); hel.rotation.order = 'YXZ'; hel.rotation.set(tip * RG, rot, 0); const h = huk * RG, hf = fram * RG;
    for (const s of ['L', 'R']) { vrid(`frontLeg.${s}_01`, 35 * hf, 0, 0); vrid(`frontLwr.${s}`, 85 * hf, 0, 0); vrid(s === 'L' ? 'rearLeg.L_01' : 'rearLwr.R', -55 * h, 0, 0); vrid(`rearHorselink.${s}`, 100 * h, 0, 0); }
    vrid('chest', brost * RG, 0, 0); DEL(nick, 38 - vand, 0); for (const n of ['tail_01', 'tail3', 'tail4', 'tail_04']) vrid(n, svans[0] * RG, svans[1] * RG, 0); hel.position.set(x, 0, z); ner(); skR(z); skuggaF.position.x = x; }
  // lilla dinon: kroppen sänks ned m och fötterna står kvar (benens IK), halsen ner
  function lilla(z, { ned = 0, hals = 0, tip = 0, vand = 0, svans = 0, rot = 0, x = 0 } = {}) { for (const n in L.B) L.B[n].quaternion.copy(L.V[n]); L.grp.visible = L.skugga.visible = true; L.grp.rotation.order = 'YXZ'; L.grp.rotation.set(tip * RG, rot, 0); L.grp.scale.setScalar(LS); L.grp.position.set(x, -ned, z); L.grp.updateMatrixWorld(true);
    lillaIK(f => { const F = L.FOT0[f]; return new THREE.Vector3(F.x, 0, F.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot).add(new THREE.Vector3(x, F.y, z)); }, () => -tip * RG);
    vridL('neck_01', 0.5 * hals * RG, 0.4 * vand * RG, 0); vridL('neck1', 0.5 * hals * RG, 0.6 * vand * RG, 0); for (const n of ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05']) vridL(n, svans * RG, 0, 0); L.grp.updateMatrixWorld(true); lillaSula(0); L.skugga.position.set(x, 0.004, z); L.skugga.rotation.set(-PI / 2, 0, rot); }
  // flyttar en dino i sidled så att den sticker ut ut m utanför kanten z (sida −1 vänster, 1 höger)
  const tillKant = (o, k, ix, sida, z, ut) => { for (let v = 0; v < 3; v++) { const b = lada(k, ix, true).z, d = sida < 0 ? z - ut - b[0] : z + ut - b[1]; o.position.z += d; o.updateMatrixWorld(true); (o === hel ? skuggaF : L.skugga).position.z += d; } };
  const kantV = i => BZ[i] - M[i][0] / 2, kantH = i => BZ[i] + M[i][0] / 2;
  const HUK = z => rosa(z, { huk: n_('huk', 1), nick: n_('nick', 45), brost: n_('brost', 8), tip: n_('tip', 14), svans: [n_('sv', 6), 0] });
  const DUCK = (ned = 0.3, lut = 0.16) => { lilla(BZ[0], { ned: n_('ned', ned), hals: n_('hals', 88), tip: n_('ltip', 10), svans: n_('lsv', 4), rot: n_('lrot', 60) * RG, x: n_('lx', 0.12) }); tillKant(L.grp, L.km[0], LI, -1, kantV(0), n_('lut', lut)); };
  const RUMPA = () => { rosa(BZ[0], { fram: n_('rf', 1), nick: 45, brost: 8, tip: n_('rtip', 20), svans: [n_('rsv', 6), 0] }); tillKant(hel, kropp, RI, 1, kantH(0), -0.12); };
  // manus 2: ögonen ovanför den större busken (1:56). halsen (nick) provas fram så att ögonen hamnar over m ovanför bladen, sett från kameran
  const iPlan = p => { const f = (BX - kam.position.x) / (p.x - kam.position.x); return kam.position.y + (p.y - kam.position.y) * f; };
  const OGON_UPP = (z, o, over) => { let a = -30, b = 45; for (let i = 0; i < 9; i++) { const k = (a + b) / 2; rosa(z, { huk: 1, tip: n_('otip', 4), ...o, nick: k }); if (iPlan(ogonMitt()) - M[1][1] > over) a = k; else b = k; } window.OGON_NICK = +b.toFixed(1); };
  const fran = (x, y, z) => new THREE.Vector3(x, y, z);
  // palmen som gömställe (0:17): kortet mellan dinorna, stammens fot vid PF, halva stammen ST m
  const PF = ZP + 0.6, ST = n_('stam', 0.33), NOS_STAM = o => { lilla(PF - 1.2, o); for (let v = 0; v < 2; v++) { const n = lillaNos(); if (o.rot) L.grp.position.x += -0.06 - n.x, L.grp.position.z += PF - n.z; else L.grp.position.z += PF - ST - 0.03 - n.z; L.grp.updateMatrixWorld(true); } L.skugga.position.set(L.grp.position.x, 0.004, L.grp.position.z); BLINK_L = 1; };
  const BAKSTAM = z => { rosa(z, { x: 0.75, vand: 25, svans: [8, 0] }); UT.full = 1; UT.leende = 0.2; };
  // bladbakgrunden till närbilden (2:32): stora mjuka blad, ritade som platshållare, och några framför halsen
  const bladTex = (bw, bh, antal, fram) => { const c = document.createElement('canvas'), g = c.getContext('2d'); let f = fram ? 91 : 23; const sl = () => (f = (f * 16807) % 2147483647) / 2147483647; c.width = bw; c.height = bh; if (!fram) { g.fillStyle = '#2f6b42'; g.fillRect(0, 0, bw, bh); }
    const F = fram ? ['#5f9f52', '#4f8f4c', '#6fae58'] : ['#35754a', '#3f8150', '#2c6340', '#4a8c55'];
    for (let i = 0; i < antal; i++) { const x = bw * (fram ? (i + 0.5) / antal : sl()), y = fram ? bh * (0.98 - 0.1 * sl()) : bh * sl(), l = (fram ? 0.62 : 0.34) * bh * (0.8 + 0.4 * sl()), a = fram ? -PI / 2 + 1.1 * (sl() - 0.5) : 2 * PI * sl(), farg = F[Math.floor(F.length * sl())];
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = farg; g.strokeStyle = 'rgba(28,72,44,0.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -l * 0.42, l, 0); g.quadraticCurveTo(l * 0.45, l * 0.42, 0, 0); g.fill(); if (fram) g.stroke(); g.strokeStyle = fram ? 'rgba(210,235,150,0.55)' : 'rgba(150,200,120,0.28)'; g.beginPath(); g.moveTo(l * 0.06, 0); g.lineTo(l * 0.9, 0); g.stroke(); g.restore(); }
    for (let i = 0; i < 26000; i++) { if (fram) g.globalCompositeOperation = 'source-atop'; g.fillStyle = sl() < 0.5 ? 'rgba(236,246,196,0.10)' : 'rgba(20,54,34,0.10)'; g.fillRect(bw * sl(), bh * sl(), 3, 3); } return tex(c); };
  const LOV = [[4.4, 2.8, 1.5, 1.3, 5, [2200, 1400, 90, false]], [2.6, 0.62, -0.75, 1.0, 62, [2200, 520, 13, true]]].map(([b, h, x, y, o, a]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ map: bladTex(...a), transparent: true, depthWrite: false, fog: false })); m.position.set(x, y, BZ[2]); m.rotation.y = -PI / 2; m.renderOrder = o; scen.add(m); return m; });
  const PALM = window.PALM_KORT, PX = PALM.position.clone(), KX = KLASE_KORT.position.clone();
  const palmen = fram => { for (const [m, p, o0] of [[PALM, PX, 1], [KLASE_KORT, KX, 1.6]]) { m.position.copy(p); m.renderOrder = fram ? 59 + o0 : o0; m.material.depthTest = fram; if (fram) { m.position.x = 0; m.position.z = PF - PALM_FOT_V.x + (p.z - PX.z); } m.userData.p0 = m.position.clone();   /* vandKort ställer palmen på p0 */ } };
  { const g = PALM.geometry; g.computeBoundingBox(); const B = g.boundingBox; PALM.userData = { b: B.max.x - B.min.x, h: B.max.y - B.min.y, y0: B.min.y, z0: (B.max.x + B.min.x) / 2 }; }
  const LAGE_ = [
    { gras: 1, r: () => HUK(GZ), mal: [0.62, GZ, 2.7] }, { r: () => HUK(GZ), mal: [0.62, GZ, 2.7] },
    { b: [0], l: () => DUCK(), mal: [0.6, BZ[0], 2.1] }, { l: () => DUCK(), mal: [0.6, BZ[0], 2.1] },
    { b: [0], r: RUMPA, mal: [0.75, BZ[0] - 0.6, 2.7] },
    { b: [1], r: () => rosa(BZ[1], { vand: 30, nick: n_('n5', -12) }), mal: [0.85, BZ[1], 2.9] },
    { b: [2], r: () => { rosa(BZ[2], { rot: PI }); tillKant(hel, kropp, RI, 1, kantH(2), 0.2); }, mal: [1.0, BZ[2], 3.4] },
    { b: [0, 1, 2], l: () => DUCK(0.36, 0.26), r: () => { rosa(BZ[1], { rot: PI, nick: 45, tip: 12, fram: 0.7 }); tillKant(hel, kropp, RI, -1, kantH(1), 0.7); }, mal: [1.15, (kantV(0) + kantH(2)) / 2 - 0.1, 6.2] },
    { b: [0, 1, 2], l: () => lilla(kantV(0) - 1.0, {}), r: () => rosa(kantH(2) + 1.2, {}), mal: [1.25, (kantV(0) + kantH(2)) / 2 + 0.1, 8.2] },
    { b: [2], l: () => { lilla(BZ[2], { x: 1.0 }); tillKant(L.grp, L.km[0], LI, -1, kantV(2), 0.2); }, r: () => { rosa(BZ[2], { rot: PI }); tillKant(hel, kropp, RI, 1, kantH(2), 0.2); }, mal: [1.0, BZ[2], 3.4] },
    { b: [1], r: () => { OGON_UPP(BZ[1] - 0.2, { x: 0.72, huk: n_('ohuk', 0.85), rot: n_('orot', -78) * RG, vand: n_('ov', 0) }, n_('over', 0.08)); UT.leende = 0; UT.forv = 0.35; }, mal: [0.85, BZ[1], 2.6] },
    { b: [1], r: () => { OGON_UPP(BZ[1] - 0.35, { x: 0.1, huk: n_('ohuk', 0.85), vand: 25 }, n_('over', 0.08)); UT.leende = 0; UT.forv = 0.45; }, l: () => { lilla(kantH(1) + 0.95, { rot: PI, hals: 14 }); vridL('neck1', 7 * RG, 25 * RG, 0); L.grp.updateMatrixWorld(true); }, mal: [0.85, BZ[1] + 0.55, 2.7] },
    { palm: 1, r: () => { rosa(PF + n_('r12', -0.2), { x: 0.75, rot: PI, vand: -25, svans: [8, 0] }); UT.full = 1; UT.leende = 0.2; }, l: () => NOS_STAM({ hals: n_('h12', 42), vand: n_('v12', -40), tip: 4 }), mal: [0.95, PF - 0.1, 2.7] },
    { palm: 1, r: () => BAKSTAM(PF + 0.12), l: () => NOS_STAM({ rot: PI / 2 }), mal: [0.95, PF + 0.1, 2.7] },
    { lov: 1, r: () => { rosa(BZ[2], { rot: n_('nrot', -20) * RG }); sikta(fran(-3, 1.2, BZ[2] + 1.6), 0.8); hel.position.z += BZ[2] - 0.1 - ogonMitt().z; hel.updateMatrixWorld(true); UT.full = 1; UT.forv = 0.45; UT.leende = 0.1; }, mal: [1.24, BZ[2], 1.05] },
    { b: [2], l: () => { lilla(BZ[2], { x: 1.0, rot: PI }); vridL('neck_01', 0.5 * n_('h15', 45) * RG, 0, 0); vridL('neck1', 0, n_('lv', 40) * RG, 0); tillKant(L.grp, L.km[0], LI, -1, kantV(2), n_('l15', 0.34)); UTL.glad = 0; UTL.leende = 1; }, r: () => { rosa(BZ[2], { x: 0.05, nick: n_('n15', 35), vand: 35 }); tillKant(hel, kropp, RI, 1, kantH(2), n_('r15', 0.42)); UT.leende = 1; }, mal: [1.0, BZ[2], 3.4] }];

  // ansiktena ritas i 2D ovanpå 3D-bilden: allt som står framför skär bort sin form ur lagret
  const pix = p => { const v = p.clone().project(kam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
  const skar = m => { const { b, h, y0 } = m.userData, p = m.position, z0 = m.userData.z0 ?? 0, u = pix(p.clone().add(new THREE.Vector3(0, y0, z0))), o = pix(p.clone().add(new THREE.Vector3(0, y0 + h, z0))), hp = u[1] - o[1], bp = hp * b / h; ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(m.material.map.image, u[0] - bp / 2, o[1], bp, hp); ctx.globalCompositeOperation = 'source-over'; };
  const stall = i => { const S = LAGE_[i], [y, z, hojd] = S.mal, m = new THREE.Vector3(0, y, z), d = new THREE.Vector3(-1, n_('kamy', 0.05), 0).normalize();
    kam.position.copy(m).addScaledVector(d, hojd / (2 * Math.tan(15 * RG))); kam.lookAt(m); kam.clearViewOffset(); kam.updateMatrixWorld();  for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = 0; BLINK_L = 0; BARL = 0; Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: false, KLASE_SVEP_POS: -1 });
    hel.visible = !!S.r; skuggaF.visible = false; L.grp.visible = L.skugga.visible = false; UT.leende = UTL.leende = 0.6; palmen(!!S.palm); LOV.forEach(m => { m.visible = !!S.lov; }); S.r?.(); S.l?.(); BUSK.forEach((m, j) => { m.visible = m.userData.sk.visible = !!S.b?.includes(j); }); GR.forEach(s => { s.visible = !!S.gras; }); return S; };
  window.DURATION = 16;
  window.seek = async t => { const S = stall(Math.round(t)), [, z] = S.mal, m = new THREE.Vector3(0, 0, z); sol.position.copy(m).setY(0).add(SOL_OFF); sol.target.position.set(0, 0, z); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort();
    for (const b of BUSK) b.rotation.y = -PI / 2; r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (S.r) ansikte(); if (S.palm) skar(PALM); if (S.l) ansikteLilla(); if (S.b) BUSK.forEach((b, j) => S.b.includes(j) && skar(b)); if (S.gras) GR.filter(s => s.position.x < 0).forEach(skar); };
  // måtten: hur långt dinorna når, och hur mycket som sticker ut utanför busken (cm, minus = täckt)
  const cm = x => Math.round(100 * x), matt = i => { const S = stall(i), u = {}; for (const [n, k, ix, på] of [['rosa', kropp, RI, S.r], ['lilla', L.km[0], LI, S.l]]) if (på) { const b = lada(k, ix), syn = lada(k, ix, true), m = S.b?.length === 1 ? BUSK[S.b[0]] : null; u[n] = { hog: cm(b.y[1]), lang: cm(b.z[1] - b.z[0]), bred: cm(b.x[1] - b.x[0]), narmast_kameran: cm(b.x[0]) }; if (m) Object.assign(u[n], { ut_vanster: cm(m.position.z - m.userData.b / 2 - syn.z[0]), ut_hoger: cm(syn.z[1] - m.position.z - m.userData.b / 2), ut_over: cm(syn.y[1] - m.userData.h) }); } return u; };
  window.TIDER = Object.fromEntries(LAGE_.map((_, i) => { window.OGON_NICK = null; const m = matt(i); if (OGON_NICK != null) m.rosa.ogon_nick = OGON_NICK, m.rosa.ogon_over = cm(iPlan(ogonMitt()) - M[1][1]); return [i, m]; }));
}
