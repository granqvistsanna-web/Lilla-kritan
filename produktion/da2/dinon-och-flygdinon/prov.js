// Dinoland 7: stillbildsprov. Körs sist i bas.html:s modul (se prov.html), så scenens egna namn (hel, kam, kritKropp …) gäller. Sökvägarna räknas från ../stenar-till-frukten/ (bas.html:s <base>).
// Tiden = bilden: 0 flygdinon i kritlook bredvid rosa dinon · 1 helbilden: stenen, tre svampar, flygdinon på stenen, rosa dinon nere · 2 högst upp i studsen, samma kamera
// 3 samma ögonblick halvnära · 4 skuggan på gräset, kameran snett uppifrån · 5 flygdinon flyger lågt bredvid rosa dinon (2:49)
// Rattar: &fs=0.8 flygdinons storlek · &sh=2.6 stenens höjd · &kamy=0.05 kamerans höjdvinkel · &sk=0.45 samma i skuggbilden
// Dinorna tittar åt +z (höger i bild), kameran står på −x.
{ const FS = +(q.get('fs') ?? 0.8), PI = Math.PI, n_ = (k, d) => +(q.get(k) ?? d), w = new THREE.Vector3(), MAPP = '../dinon-och-flygdinon/', TL = new THREE.TextureLoader();
  // avsnitt 1:s saker göms: palmen, klasen, stenarna, trollsländan, lilla dinon. Ängen, kullarna och himlen är kvar
  for (const k of [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), TROLL?.grupp, LILLA?.grp, LILLA?.skugga]) if (k) k.visible = false;
  Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 40 }); sol.shadow.camera.updateProjectionMatrix();

  // ---- flygdinon: riggen ur flygdino.js, rosa dinons kritmaterial och konturskal i hennes egen rostbruna ton ----
  const { skapaFlygdino } = await import(MAPP + 'flygdino.js'), { DecalGeometry } = await import('three/addons/geometries/DecalGeometry.js');
  const F = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat: (T, g) => kritKropp({ map: q.has('ra') ? T : plattTextur(T.image) }, g), konturMat: () => { const m = konturMaterial(new THREE.Color('#8c3f24')), f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('normal * 0.0110', 'normal * ' + (0.011 / FS).toFixed(4)); }; return m; } });   // skalet lika tjockt i bild som rosa dinons, fast figuren är förminskad
  const FG = new THREE.Group(); FG.add(F.hel); FG.scale.setScalar(FS); scen.add(FG); F.kropp.castShadow = true; F.kropp.frustumCulled = false; F.kropp.children.forEach(o => { o.frustumCulled = false; });
  const fSk = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), KORT_SKUGGOR[0].material.clone()); fSk.rotation.x = -PI / 2; fSk.scale.set(0.7 * FS, 0.95 * FS, 1); fSk.renderOrder = 0.6; scen.add(fSk);
  // står: y = ytan hon står på. rot 0 = magen åt +z (höger), PI = åt vänster, −PI/2 = mot kameran
  const flygSta = (z, y, rot, { x = 0, nick = 0, vand = 0, lut = 0, le = 0.4, oppen = 0, o = 0, glad = 0, stor = 1 } = {}) => { FG.visible = true; F.markpose(); F.vingar(...(q.get('vik') || '0.9,0.9,0.45,0.8').split(',').map(Number));   /* vingarna längre bak mot ryggen än modulens 0,5: då göms den bortre vingen bakom kroppen i stället för att sticka fram som en ljus flik vid halsen */ F.vrid('huvud', -0.2 + nick, vand, lut); FG.rotation.set(0, rot, 0); FG.position.set(x, y + F.MARK_Y * FS, z); F.mun({ le, oppen, o }); F.ogon(1, glad, stor); fSk.visible = y < 0.01; fSk.position.set(x, 0.004, z); };
  // flyger: rot som ovan (dit näbben pekar), vinge = hur högt vingarna står
  const flygLuft = (z, y, rot, { x = 0, vinge = 0.2, nick = -0.6, bank = 0, le = 0.6, glad = 0 } = {}) => { FG.visible = true; F.flygpose({ vinge, hand: 0.08, nick }); FG.rotation.order = 'YXZ'; FG.rotation.set(0, rot, bank); FG.position.set(x, y, z); F.mun({ le }); F.ogon(1, glad); fSk.visible = false; };

  // ---- korten ur Flow (bilder/frilagg.py): foten på marken, vända mot kameran ----
  const MATT = await (await fetch(MAPP + 'bilder/matt.json')).json();
  const kortet = async (namn, hojd, z, x, ordning) => { const t = await TL.loadAsync(MAPP + `bilder/${namn}.png`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); const [bw, bh] = MATT[namn], b = hojd * bw / bh, g = new THREE.PlaneGeometry(b, hojd); g.translate(0, hojd / 2 - 0.02, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); m.position.set(x, 0, z); m.rotation.y = -PI / 2; m.renderOrder = ordning; m.userData = { b, h: hojd }; scen.add(m);
    const s = m.userData.sk = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), KORT_SKUGGOR[0].material.clone()); s.rotation.x = -PI / 2; s.scale.set(0.8, b * 1.15, 1); s.position.set(x, 0.003, z); s.renderOrder = 0.5; scen.add(s); return m; };
  const SH = n_('sh', 2.6), ZS = 3.15, STEN = await kortet('sten', SH, ZS, 0.45, 1), HYLLA = SH * 0.955, ZF = ZS + 0.04 * STEN.userData.b - 0.08;   // hyllan: 95,5 % av kortets höjd, mitten 4 % till höger om kortets mitt, 27 % bred; hon står strax till vänster om mitten
  // ---- rosa dinon ----
  const RI = [...Array(kropp.geometry.attributes.position.count).keys()].filter(i => i % 3 === 0);
  const lada = () => { kropp.skeleton.update(); const u = { y: [99, -99], z: [99, -99] }; for (const i of RI) { kropp.getVertexPosition(i, w); w.applyMatrix4(kropp.matrixWorld); for (const a of 'yz') { u[a][0] = Math.min(u[a][0], w[a]); u[a][1] = Math.max(u[a][1], w[a]); } } return u; };
  // y = ytan under fötterna (null: i luften på höjden luft). nick < 0 lyfter huvudet. huk 0…1 viker benen (i luften)
  function rosa(z, { y = 0, luft = null, x = 0, rot = 0, nick = 0, vand = 0, tip = 0, huk = 0, svans = 0 } = {}) { vila(); hel.visible = true; hel.rotation.order = 'YXZ'; hel.rotation.set(tip * RG, rot, 0); const h = huk * RG;
    for (const s of ['L', 'R']) { vrid(`frontLeg.${s}_01`, 35 * h, 0, 0); vrid(`frontLwr.${s}`, 85 * h, 0, 0); vrid(s === 'L' ? 'rearLeg.L_01' : 'rearLwr.R', -55 * h, 0, 0); vrid(`rearHorselink.${s}`, 100 * h, 0, 0); }
    DEL(nick, 38 - vand, 0); for (const n of ['tail_01', 'tail3', 'tail4', 'tail_04']) vrid(n, svans * RG, 0, 0);
    hel.position.set(x, 0, z); hel.updateMatrixWorld(true); hel.position.y += (luft ?? y) - (lada().y[0] - KANT); hel.updateMatrixWorld(true);
    skuggaF.visible = luft === null && y < 0.01; skuggaF.position.set(x, 0.004, z); }
  const nos = () => { hel.updateMatrixWorld(true); return ogonMitt(); };

  // ---- studsen räknas ur figurerna: flygdinon på hyllan, rosa dinons nos 15 cm från näbben och i näbbens höjd; jättesvampen står rakt under henne ----
  const ytterst = (K, G, tecken) => { K.skeleton.update(); let b = null; for (let i = 0; i < G.attributes.position.count; i += 3) { K.getVertexPosition(i, w); w.applyMatrix4(K.matrixWorld); if (!b || tecken * w.z > tecken * b.z) b = w.clone(); } return b; };
  const flygTopp = () => flygSta(ZF, HYLLA, -PI * 0.86, { nick: 0.06, le: 0.9, oppen: +(q.get('gap') ?? 0.5), stor: 1.12 }), STUDS = { nick: -10, vand: 14, tip: -8, huk: 0.45, svans: -10 };
  flygTopp(); scen.updateMatrixWorld(true); const NABB = ytterst(F.kropp, F.geo, -1);
  rosa(0, { luft: 0, ...STUDS }); const NOS0 = ytterst(kropp, kropp.geometry, 1), ZR = NABB.z - n_('glapp', 0.08) - NOS0.z, LUFT = NABB.y - 0.04 - NOS0.y;
  const rosaTopp = () => { rosa(ZR, { luft: LUFT, ...STUDS }); UT.forv = 0.7; UT.leende = 0.3; };
  const SV = [[0.5, ZR - 2.25], [0.85, ZR - 1.15], [1.25, ZR]], SVAMP = []; for (const [i, [h, z]] of SV.entries()) SVAMP.push(await kortet(`svamp${i + 1}`, h, z, 0.4, 1 + 0.1 * i));
  // krittuvor framför fötterna (avsnitt 1:s tuvor, kritig/gras-N.png): sakerna står i gräset, inte på det
  const GRAS = await Promise.all([1, 2, 3, 4, 5, 6].map(i => TL.loadAsync(`kritig/gras-${i}.png`))), TUVOR = []; GRAS.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });
  const tuva = (z, b, i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: GRAS[i % 6], transparent: true, depthWrite: false, depthTest: false })); m.scale.set(b, b * 150 / 220, 1); m.center.set(0.5, 0.04); m.position.set(0.3, 0, z); m.renderOrder = 3; scen.add(m); TUVOR.push(m); };
  SV.forEach(([h, z], i) => { tuva(z - 0.2 - 0.04 * i, 0.36, i); tuva(z + 0.24 + 0.05 * i, 0.3, i + 3); }); tuva(ZS - 0.2, 0.4, 1); tuva(ZS + 0.35, 0.34, 4);
  const TOPP = SV.map(([h]) => h * 0.93), HEL = [1.75, ZR - 1.28, 4.2];   // TOPP: där fötterna står, strax under hattens högsta punkt. HEL: helbildens mitt och höjd i meter

  const LAGE = [
    { mal: [0.72, 0.1, 2.4], r: () => { rosa(-0.95, { nick: -4, vand: 20 }); UT.leende = 0.8; }, f: () => flygSta(1.15, 0, -PI * 0.8, { vand: 0.15, le: 0.8 }) },
    { mal: HEL, alla: 1, r: () => { rosa(ZR - 3.9, { nick: -22, vand: 10 }); UT.leende = 0.3; UT.forv = 0.3; }, f: () => flygSta(ZF, HYLLA, -PI * 0.22, { nick: -0.05, vand: -0.3 }) },
    { mal: HEL, alla: 1, r: rosaTopp, f: flygTopp },
    { mal: [NABB.y - 0.3, NABB.z - 0.35, 2.3], alla: 1, r: rosaTopp, f: flygTopp },
    { mal: [0.35, 0.3, 3.4], kamy: n_('sk', 0.45), r: () => { rosa(-1.9, { nick: 32, vand: 12 }); UT.forv = 0.5; }, f: () => flygLuft(2.6, 3.0, -PI * 0.72, { x: -1.6, vinge: 0.12 }) },
    { mal: [0.95, 0.3, 3.0], r: () => { rosa(-1.3, { nick: -8, vand: 22, x: 0.5 }); UT.glad = 0.6; UT.leende = 1; }, f: () => flygLuft(1.1, 1.3, -PI * 0.12, { x: -0.35, vinge: 0.28, bank: -0.12, le: 1 }) }];
  const stall = i => { const S = LAGE[i], [y, z, hojd] = S.mal, m = new THREE.Vector3(0, y, z), d = new THREE.Vector3(-1, S.kamy ?? n_('kamy', 0.05), 0).normalize();
    kam.position.copy(m).addScaledVector(d, hojd / (2 * Math.tan(15 * RG))); kam.lookAt(m); kam.clearViewOffset(); kam.updateMatrixWorld(); for (const k in UT) UT[k] = 0; blink = 0;
    Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: true, KLASE_SVEP_POS: -1 });
    for (const k of [STEN, ...SVAMP]) k.visible = k.userData.sk.visible = !!S.alla; for (const k of TUVOR) k.visible = !!S.alla; S.r(); S.f(); F.syns(kam); return S; };
  window.DURATION = LAGE.length;
  window.seek = async t => { const S = stall(Math.round(t)), [, z] = S.mal; sol.position.set(0, 0, z).add(SOL_OFF); sol.target.position.set(0, 0, z); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort();
    for (const k of [...KORT, window.KLASE_KORT]) if (k) k.visible = false; r.render(scen, kam); ctx.clearRect(0, 0, W, H); ansikte(); };

  // ---- rörelseprovet (&rorelse): studsen (helbild, sedan halvnära), landningen på stenen, vingslagen i en låg sväng. Raka klipp. ----
  // Rosa dinons hopp är avsnitt 1:s (hoppPose: huk, avstamp, luften, fjädring), flygdinons flykt och landning är portade ur da1-flygodla/index.html.
  if (q.has('rorelse')) {
    const kl = x => Math.min(1, Math.max(0, x)), mj = mjukk, sin = Math.sin, STA_VIK = [0.9, 0.9, 0.45, 0.8], EFF = 'assets/ljud/effekter/';
    // högst upp i studsen med hoppets egen pose: nosen i näbbens höjd, 8 cm ifrån
    hel.rotation.set(0, 0, 0); hoppPose(0.6); hel.position.set(0, 0, 0); hel.updateMatrixWorld(true); const N1 = ytterst(kropp, kropp.geometry, 1);
    const ZR2 = NABB.z - n_('glapp', 0.08) - N1.z, BAGE3 = NABB.y - 0.04 - N1.y - (STA_Y + TOPP[2]);
    const PL = [{ z: ZR2 - 3.45, h: 0 }, { z: SV[0][1], h: TOPP[0], i: 0 }, { z: SV[1][1], h: TOPP[1], i: 1 }, { z: ZR2, h: TOPP[2], i: 2 }];
    // hoppen: [början, längd, från, till, bågens höjd]. Tre hopp uppför svamparna, sedan fyra höga studsar på jättesvampen
    const HOPP = [[0.9, 1.25, 0, 1, 0.3], [2.2, 1.25, 1, 2, 0.3], [3.5, 1.25, 2, 3, 0.3], ...[4.75, 6.35, 7.95, 9.55].map(t => [t, 1.6, 3, 3, BAGE3])], SLUT_A = 11.15;
    const LAND = HOPP.map(([t0, T, , b, bg]) => ({ t: t0 + 0.85 * T, i: PL[b].i, A: bg > 0.4 ? 0.2 : 0.13 }));
    // svampens svikt: hatten trycks ned när hon landar och fjädrar tillbaka (dämpad svängning), och lite när hon tar sats
    const svikt = (i, t) => { let d = 0; for (const L of LAND) if (L.i === i && t > L.t) { const u = t - L.t; d += L.A * 1.5 * Math.exp(-6 * u) * sin(11 * u); }
      for (const [t0, T, a] of HOPP) if (PL[a].i === i) { const u = (t - t0) / T; if (u > 0 && u < 0.35) d += 0.05 * (u < 0.3 ? mj(u / 0.3) : 1 - mj((u - 0.3) / 0.05)); } return d; };
    const C0 = 12.4, D0 = 19.9; window.DURATION = 27.9;
    window.LJUD = [...LAND.map((L, n) => ({ t: L.t, fil: EFF + `boing/boing-${n % 4 + 1}.m4a`, vol: L.A > 0.15 ? 0.5 : 0.35 })),
      { t: C0 + 2.4, fil: EFF + 'vingflax/vingflax-1.m4a', vol: 0.4 }, { t: C0 + 3.4, fil: EFF + 'landa-mjuk/landa-mjuk-1.m4a', vol: 0.4 }, { t: D0 + 0.4, fil: EFF + 'vingflax/vingflax-2.m4a', vol: 0.3 }, { t: D0 + 5.6, fil: EFF + 'vingflax/vingflax-3.m4a', vol: 0.3 }];

    // A och B: studsen. Flygdinon står på hyllan och följer rosa dinon med blicken; k = hur nära nosen är näbben (0…1)
    function studsen(t) {
      hel.visible = true; hel.rotation.set(0, 0, 0); skuggaF.visible = false; let k = 0;
      const H = HOPP.find(([t0, T]) => t >= t0 && t < t0 + T);
      if (H) { const [t0, T, ia, ib, bg] = H, a = PL[ia], b = PL[ib], u = (t - t0) / T, s = hoppPose(u);
        if (s < 0) { const p = u <= 0.35 ? a : b; stallPa(p.z, p.h * (1 - (p.i != null ? svikt(p.i, t) : 0))); }
        else { const e = s * s * (3 - 2 * s); hel.position.set(0, STA_Y + a.h + (b.h - a.h) * s + bg * 4 * s * (1 - s) + 0.3 * Math.max(0, b.h - a.h) * sin(Math.PI * s), a.z + (b.z - a.z) * e); hel.updateMatrixWorld(true);
          if (bg > 0.4) k = sin(Math.PI * s) ** 2; } }
      else { const fore = t < HOPP[0][0], p = fore ? PL[0] : PL[3]; vila(); DEL(fore ? -22 * (1 - mj((t - 0.3) / 0.5)) : -18 * mj((t - SLUT_A) / 0.5), 13, 0); andas(t); stallPa(p.z, p.h * (1 - (p.i != null ? svikt(p.i, t) : 0))); skuggaF.visible = fore; skuggaF.position.set(0, 0.004, p.z); }
      const uppe = kl((t - 4.75) / 0.6);   // från första höga studsen: glad hela tiden, förvånad högst upp
      UT.leende = 0.4 + 0.6 * uppe; UT.forv = 0.6 * k * (t < 7.9 ? 1 : 0.3); UT.glad = t > SLUT_A ? mj((t - SLUT_A) / 0.4) * 0.6 : 0; blink = [0.5, 6.1, 11.6].some(b => t > b && t < b + 0.13) ? 1 : 0;
      SVAMP.forEach((m, i) => { const d = svikt(i, t); m.scale.set(1 + 0.5 * d, 1 - d, 1); });
      flygSta(ZF, HYLLA, -PI * 0.86, { nick: 0.06 + 0.32 * (1 - k) * (1 - 0.5 * uppe), le: 0.4 + 0.5 * Math.max(k, 0.6 * uppe), oppen: 0.5 * k, stor: 1 + 0.12 * k, glad: 0 });
      F.ogon([2.9, 8.9].some(b => t > b && t < b + 0.13) ? 0.08 : 1, 0, 1 + 0.12 * k); FG.position.y += 0.004 * sin(2 * Math.PI * t / 2.6);
    }
    // C: landningen på stenen (7,5 s). Hon glider in från höger, bromsar med ett stort vingslag, tar hyllan med fötterna, fäller vingarna och tittar ner
    const LSTART = new THREE.Vector3(0.9, HYLLA + 1.0, ZF + 3.0), LMAL = new THREE.Vector3(0, HYLLA + F.MARK_Y * FS, ZF), ROT0 = Math.atan2(LMAL.x - LSTART.x, LMAL.z - LSTART.z), ROT1 = -PI * 0.86, TNER = 3.4, LM = 0.22;
    function landningen(t) {
      rosa(ZF - 3.3, { nick: -26 + 6 * mj((t - 2.2) / 1.5), vand: 10 }); andas(t); UT.forv = 0.5 * (1 - mj((t - 4.6) / 0.6)); UT.leende = 0.3 + 0.6 * mj((t - 4.6) / 0.6); blink = [1.4, 5.4].some(b => t > b && t < b + 0.13) ? 1 : 0;
      FG.visible = true; fSk.visible = false; F.nollst(); const u = Math.min(1, t / TNER), ux = 1 - (1 - u) ** 2, uy = u ** 1.6;
      FG.position.set(LSTART.x + (LMAL.x - LSTART.x) * ux, LSTART.y + (LMAL.y - LSTART.y) * uy, LSTART.z + (LMAL.z - LSTART.z) * ux);
      const broms = mj((t - 2.2) / 1.2), stod = mj((t - TNER) / 0.25), vand = mj((t - 3.6) / 1.0), fall = mj((t - 3.6) / 1.4), luta = 0.9 + (LM - 0.9) * broms, titt = mj((t - 5.0) / 0.7);
      F.hel.rotation.order = 'YXZ'; F.hel.rotation.set(luta, 0, 0); FG.rotation.order = 'YXZ'; FG.rotation.set(0, ROT0 + (ROT1 - ROT0) * vand, 0.08 * sin(Math.PI * Math.min(1, t / 2.2)));
      const glidslag = (1 - mj((t - 1.6) / 0.6)) * 0.42 * sin(2 * Math.PI * (t + 0.2) / 2.0) + 0.08, bromsslag = Math.max(0, sin(Math.PI * kl((t - 2.3) / 1.2))) * 0.75 - 0.25 * mj((t - 3.1) / 0.3), flapp = (1 - broms) * glidslag + broms * bromsslag;
      F.vingar(flapp * (1 - fall) + STA_VIK[0] * fall, (0.22 * sin(2 * Math.PI * t / 2.0 - 0.8) * (1 - broms) + 0.2 * broms) * (1 - fall) + STA_VIK[1] * fall, STA_VIK[2] * fall, STA_VIK[3] * fall);
      F.vrid('huvud', -0.67 * (luta - LM) - 0.2 * stod + 0.3 * titt, 0, 0);   // näbben vågrät medan kroppen reser sig, sedan ner mot rosa dinon
      const ben = 0.5 + (-0.25 - 0.5) * mj((t - 2.4) / 0.8), fot = -1.1 * mj((t - 2.6) / 0.7);
      for (const s of ['V', 'H']) { F.vrid('ben' + s, ben * (1 - stod) - LM * stod, 0, 0); F.vrid('fot' + s, fot, 0, 0); }
      F.vrid('svans', 0.15 * sin(2 * Math.PI * t / 2.0 - 1.4) * (1 - stod) + 0.1 * broms * (1 - stod), 0, 0);
      const efter = Math.max(0, t - TNER); FG.position.y += FS * stod * (-0.03 * Math.exp(-efter * 5) * sin(Math.min(Math.PI, efter * 9)) + 0.004 * sin(2 * Math.PI * efter / 2.6) * mj((t - 4.6) / 0.5));
      F.mun({ le: 0.5 + 0.4 * titt }); F.ogon([1.2, 4.9].some(b => t > b && t < b + 0.13) ? 0.08 : 1);
    }
    // D: vingslagen (8 s). Hon kommer lågt från höger, svänger runt framför rosa dinon och flyger ut igen: två slag in, glid med krängning i svängen, slag ut
    const RAK = 2.6, RAD = 0.7, MZ = 2.3, BANA = 2 * RAK + Math.PI * RAD;
    function svangen(t) {
      const s = BANA * kl(t / 8), p = new THREE.Vector3(), i = s < RAK ? 0 : s < RAK + Math.PI * RAD ? 1 : 2, a = (s - RAK) / RAD; let rot, bank = 0;
      if (i === 0) { p.set(0.5, 0, MZ + RAK - s); rot = Math.PI; } else if (i === 1) { p.set(-0.2 + RAD * Math.cos(a), 0, MZ - RAD * sin(a)); rot = Math.PI + a; bank = 1; } else { p.set(-0.9, 0, MZ + (s - RAK - Math.PI * RAD)); rot = 2 * Math.PI; }
      bank = 0.3 * mj((s - RAK + 0.5) / 0.7) * (1 - mj((s - RAK - Math.PI * RAD + 0.2) / 0.7)); const styrka = 1 - 0.85 * mj((s - RAK + 0.9) / 0.6) + 0.85 * mj((s - RAK - Math.PI * RAD + 0.1) / 0.6), fas = 2 * Math.PI * t / 2.0;
      p.y = 1.55 - 0.05 * FS * styrka * sin(fas - 0.5) + 0.04 * sin(2 * Math.PI * t / 8);
      FG.visible = true; fSk.visible = false; F.nollst(); F.hel.rotation.order = 'YXZ'; F.hel.rotation.set(0.9, 0, 0); FG.rotation.order = 'YXZ'; FG.rotation.set(0, rot, -bank);   /* minus: hon svänger åt vänster och lutar inåt i svängen, vänster vinge ned */ FG.position.copy(p);
      F.vingar(0.42 * styrka * sin(fas) + 0.12 * (1 - styrka) + 0.04, 0.22 * styrka * sin(fas - 0.8) + 0.03); F.vrid('huvud', -0.6 + 0.04 * styrka * sin(fas - 1.2), 0, 0);
      for (const b of ['benV', 'benH']) F.vrid(b, 0.5 + 0.08 * sin(fas - 1.6), 0, 0); F.vrid('svans', 0.12 * sin(fas - 1.4), 0, 0); F.mun({ le: 0.9 }); F.ogon([2.2, 6.4].some(b => t > b && t < b + 0.13) ? 0.08 : 1);
      // rosa dinon följer henne med huvudet: upp mot henne när hon kommer, mot kameran när hon svänger där
      rosa(-0.7, { nick: -10 - 6 * sin(Math.PI * kl(t / 8)), vand: 8 + 16 * mj((s - RAK) / (Math.PI * RAD)) }); andas(t); UT.leende = 0.6 + 0.4 * mj((t - 2.5) / 0.6); UT.glad = 0.6 * mj((t - 3.2) / 0.5) * (1 - mj((t - 6.5) / 0.5)); blink = [1.0, 7.0].some(b => t > b && t < b + 0.13) ? 1 : 0;
    }
    const DELAR = [[0, HEL, 1, 1, studsen], [7.95, [NABB.y - 0.3, NABB.z - 0.35, 2.3], 1, 1, studsen], [C0, [1.72, ZF - 1.0, 3.9], 1, 0, landningen], [D0, [1.05, 1.25, 3.3], 0, 0, svangen]];   // [början, kamerans mitt och höjd, stenen, svamparna, rörelsen]
    window.seek = async t => { const n = DELAR.findLastIndex(D => t >= D[0]), [t0, [y, z, hojd], sten, svamp, f] = DELAR[Math.max(0, n)], m = new THREE.Vector3(0, y, z), d = new THREE.Vector3(-1, n_('kamy', 0.05), 0).normalize();
      kam.position.copy(m).addScaledVector(d, hojd / (2 * Math.tan(15 * RG))); kam.lookAt(m); kam.clearViewOffset(); kam.updateMatrixWorld(); for (const k in UT) UT[k] = 0; blink = 0;
      Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: true, KLASE_SVEP_POS: -1 });
      STEN.visible = STEN.userData.sk.visible = !!sten; SVAMP.forEach(k => { k.visible = k.userData.sk.visible = !!svamp; k.scale.set(1, 1, 1); }); TUVOR.forEach((k, i) => { k.visible = i < 6 ? !!svamp : !!sten; });
      f(f === studsen ? t : t - t0); F.syns(kam); sol.position.set(0, 0, z).add(SOL_OFF); sol.target.position.set(0, 0, z); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort();
      for (const k of [...KORT, window.KLASE_KORT]) if (k) k.visible = false; r.render(scen, kam); ctx.clearRect(0, 0, W, H); ansikte(); };
  }
  // måtten (cm): hur stora de är, fotavtrycket mot hattarna, nosen mot näbben
  const cm = v => Math.round(100 * v), fl = () => { F.kropp.skeleton.update(); const u = { y: [99, -99], z: [99, -99] }; for (let i = 0; i < F.geo.attributes.position.count; i += 3) { F.kropp.getVertexPosition(i, w); w.applyMatrix4(F.kropp.matrixWorld); for (const a of 'yz') { u[a][0] = Math.min(u[a][0], w[a]); u[a][1] = Math.max(u[a][1], w[a]); } } return u; };
  { stall(0); scen.updateMatrixWorld(true); const R = lada(), Fb = fl(), fot = ['frontLwr.L', 'rearHorselink.L'].map(n => new THREE.Vector3().setFromMatrixPosition(BEN[n].matrixWorld).z);
    window.TIDER = { rosa: { hog: cm(R.y[1]), lang: cm(R.z[1] - R.z[0]), fotter_isar: cm(Math.abs(fot[0] - fot[1])) }, flygdinon: { hog: cm(Fb.y[1]), bred_i_bild: cm(Fb.z[1] - Fb.z[0]) }, svampar_bredd: SVAMP.map(m => cm(m.userData.b)), svampar_hojd: SV.map(([h]) => cm(h)), sten: { hog: cm(SH), bred: cm(STEN.userData.b), hylla: cm(HYLLA) }, studs: { rosa_fotter: cm(LUFT), over_jattesvampen: cm(LUFT - TOPP[2]), nabb_hojd: cm(NABB.y), zr: cm(ZR) } }; }
}
