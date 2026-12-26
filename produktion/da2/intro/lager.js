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

  // ---- lilla dinon går (variant H–J): gången ur ../dinon-vill-bada/film.js (gaFot), på plan mark. Lite kortare steg än rosa dinon, samma takt
  const LFART = 0.25, LPER = 2 * SLAG * 0.75, zl = t => LFART * t; if (new URLSearchParams(location.search).get('vem') === 'lilla') { const LS = 0.84; LILLA.S *= LS; for (const n in LILLA.FOT0) LILLA.FOT0[n].multiplyScalar(LS); LILLA.LS = LS; }
  function lilla(t) { const L = LILLA, LS = L.LS, D = 0.58, v0 = t / LPER, fas = 2 * PI * v0, sv = {}; for (const n in L.B) L.B[n].quaternion.copy(L.V[n]); L.grp.scale.setScalar(LS); L.grp.rotation.set(0.022 * Math.sin(2 * fas + 2.2), 0, 0); L.grp.position.set(0, 0, zl(t)); L.grp.updateMatrixWorld(true); vridL('hips', 0, 0, 0.012 * Math.sin(fas));
    const mal = (f, p) => { const q2 = v0 + p, c = Math.floor(q2), del = q2 - c, F = L.FOT0[f], plant = c => zl((c - p + D / 2) * LPER); let z = plant(c), l = 0; sv[f] = 0;
      if (del > D) { const u = (del - D) / (1 - D), z1 = plant(c + 1); z += (z1 - z) * mjukk(u); l = 0.085 * LS * Math.sin(PI * u) ** 0.8; sv[f] = Math.sin(PI * u) * Math.cos(PI * u); }
      const m = new THREE.Vector3(F.x, F.y + l, z + F.z), [o, n] = L.BEN_L.find(b => b[2] === f), h = VARLD(L.B[o]), k = VARLD(L.B[n]), R2 = (0.985 * (h.distanceTo(k) + k.distanceTo(VARLD(L.B[f])))) ** 2, dz = m.z - h.z; if (dz * dz < R2) m.y = Math.max(m.y, h.y - Math.sqrt(R2 - dz * dz)); return m; }, rull = f => 0.9 * (sv[f] ?? 0) - L.grp.rotation.x;
    for (let k = 0; k < 2; k++) { lillaIK(mal, rull); L.grp.position.y -= Math.min(...L.BEN_L.map(([, , , ta]) => VARLD(L.B[ta]).y - L.FOT0[ta].y)); } L.grp.position.y += (0.016 * (1 + Math.sin(2 * fas + 0.6)) - 0.03) * LS; L.grp.updateMatrixWorld(true); lillaIK(mal, rull); lillaSula(0);
    vridL('neck1', 0.06 * Math.sin(2 * fas - 0.5), -0.35, 0); ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05'].forEach((n, i) => vridL(n, 0.03 * Math.sin(2 * fas - 1 - 0.5 * i), 0.13 * Math.sin(fas - 0.6 * i), 0)); L.grp.updateMatrixWorld(true);
    for (const k in UTL) UTL[k] = 0; UTL.leende = 0.8; BLINK_L = t > 0.95 && t < 1.08 ? 1 : 0; BARL = 0; }

  // ---- flygdinon: riggen ur ../dinon-och-flygdinon/flygdino.js med materialen ur dess prov.js. Ett lugnt vingslag på två slag, vingen snabbare ner än upp
  const { skapaFlygdino } = await import('../dinon-och-flygdinon/flygdino.js'), { DecalGeometry } = await import('three/addons/geometries/DecalGeometry.js');
  const VEMNU = new URLSearchParams(location.search).get('vem'), D7 = ['flyg-g', 'flyg-i', 'flyg-5'].includes(VEMNU);   // flyg-g (variant G): samma flykt med ansiktet ur Dinoland 7 (Sanna 25/12: "mouth less happy and default and smaller eyes")
  const F = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, ogonSkala: D7 ? 0.72 : 1, kroppMat: (T, g) => kritKropp({ map: plattTextur(T.image) }, g), konturMat: () => konturMaterial(new THREE.Color('#8c3f24')) });
  const FG = new THREE.Group(); FG.add(F.hel); scen.add(FG); F.kropp.frustumCulled = false; F.kropp.children.forEach(o => { o.frustumCulled = false; });
  const FL = window.FLYGLAGE = { rot: -0.28, bank: -0.15, luta: 0.75, vinge: 0.14, ner: -0.1 };
  // flyg-i (variant I): hon flyger först bort från oss, över dalen, och svänger sedan upp åt höger ovanför titeln
  // flyg-5 (J5, Sanna 26/12: "add slight head look down on word of flying dino"): hon tittar ner på ordet medan bokstäverna kommer, och upp igen när hon flyger vidare
  const NED = t => 0.42 * mjukk(Math.min(1, Math.max(0, (t - 3.25) / 0.55))) * (1 - mjukk(Math.min(1, Math.max(0, (t - 4.75) / 0.6))));
  const IU = t => mjukk(Math.min(1, Math.max(0, (t - 1.5) / 1.7))), IROT = t => 0.4 - 0.68 * IU(t);
  function flyg(t) { const f = 2 * PI * t / (2 * SLAG), s = Math.sin(f + 0.35 * Math.sin(f)); F.flygpose({ luta: FL.luta + 0.03 * Math.cos(f), nick: -0.62 + 0.04 * Math.cos(f - 0.5) + (VEMNU === 'flyg-5' ? NED(t) : 0), vinge: FL.vinge + 0.36 * s, hand: 0.05 + 0.2 * Math.sin(f - 0.8) });
    FG.rotation.order = 'YXZ'; FG.rotation.set(0, PI * (VEMNU === 'flyg-i' ? IROT(t) : FL.rot), FL.bank); FG.position.set(0, -0.035 * Math.cos(f - 0.6), 0); F.mun(D7 ? { le: -0.3 + 0.7 * 0.9, fran: 0.25 } : { le: 1, oppen: 0 }); F.ogon(t > 2.6 && t < 2.73 ? 0 : 1, 0); }

  // ---- trollsländan (variant G): modulen ur ../trollslanda. Svävar i himlen från första bilden, flyger i en båge över fruktpalmen, svävar vid dammen och drar ut till höger innan titeln kommer.
  // Banan är i bildpunkter på introts 1920 × 1080 (TPX per meter) och skrivs till lager/data.json, så att liv.py lägger bilden på samma ställe
  let TR = null, trFlyg = null; const TPX = 300, TS = (x, y) => new THREE.Vector3(0, -y / TPX, x / TPX);
  if (/^troll/.test(VEMNU)) { TR = await skapaTrollslanda(THREE, GLTFLoader, { kritig: true, mergeVertices }); scen.add(TR.grupp); const mot = new THREE.Vector3(-0.75, 0, 1);
    trFlyg = bana([TS(215, 215), TS(260, 200), TS(1440, 500), TS(2120, 210)], [[-1, -0.4], [0.35, 1.65], [2.1, 3.1]], { blick: [mot, mot, mot], via: [null, TS(930, -90)], avfard: { upp: 0.25 } }); }
  // troll-j (variant J, Sanna 26/12: "should not fly up just a bit above water and to the right"): lågt över dammen, rakt åt höger, med en liten gungning. Höjden är mot marken, rikare.py lägger den på dammen
  const trJ = t => { const u = Math.min(1, t / 0.7), s = u < 1 ? 0.7 * (u ** 3 - u ** 4 / 2) : t - 0.35; return { p: TS(330 + 820 * s, 905 + 7 * Math.sin(2 * PI * t / 1.3)), rikt: new THREE.Vector3(0, 0, 1), fart: 0.5 + 1.2 * mjukk(u), lut: 0, nick: 0.08 * mjukk(u), svav: 0 }; };
  // troll-5 (J5, Sanna 26/12: "start flying outside frame, so it moves in frame and also fly a bit more natural"): kommer in från vänster utanför bild, bromsar in och svävar en stund över dammen, tittar mot oss och pilar vidare åt höger.
  // Farten är en kurva (bildpunkter/s vid tiden t), läget är summan av den. Nosen upp när den bromsar, ner när den gasar. Fortfarande lågt över vattnet
  const FART5 = [[0, 1500], [0.25, 1450], [0.75, 330], [1.05, 60], [1.3, 90], [1.65, 900], [2.0, 1700], [3.2, 1900]], v5 = t => { const i = Math.max(0, FART5.findLastIndex(k => t >= k[0])), a = FART5[i], b = FART5[i + 1] ?? a; return a[1] + (b[1] - a[1]) * mjukk(Math.min(1, (t - a[0]) / Math.max(1e-6, b[0] - a[0]))); };
  const tr5 = t => { let x = -170; const n = Math.round(t * 240); for (let i = 0; i < n; i++) x += v5((i + 0.5) / 240) / 240; const svav = 1 - mjukk(Math.min(1, v5(t) / 700)), acc = (v5(t + 0.04) - v5(Math.max(0, t - 0.04))) / 0.08;
    const y = 880 + 34 * mjukk(Math.min(1, t / 0.8)) + 7 * Math.sin(2 * PI * 0.8 * t) + 4 * Math.sin(2 * PI * 1.9 * t + 1) - 16 * mjukk(Math.min(1, Math.max(0, (t - 1.35) / 0.6)));
    return { p: TS(x, y), rikt: new THREE.Vector3(-0.55 * svav, 0, 1), fart: Math.min(1.7, v5(t) / 1000), lut: 0.1 * svav * Math.sin(2 * PI * 0.8 * t), nick: Math.max(-0.2, Math.min(0.2, acc / 16000)), svav }; };
  const trL = t => VEMNU === 'troll-5' ? tr5(t) : VEMNU === 'troll-j' ? trJ(t) : trFlyg(Math.min(t, 3.099));

  // ---- kameran: långt bort med liten vinkel (nästan utan perspektiv), snett uppifrån som dalen
  const VEM = { rosa: { grupp: hel, stall: rosa, mitt: t => [0, 0.78, zf(t)], hojd: 2.3, ner: 0.1, ank: t => [0, 0, zf(t)] }, flyg: { grupp: FG, stall: flyg, mitt: () => [0, 0, 0], hojd: 2.3, get ner() { return FL.ner; }, ank: () => [0, 0, 0] },
    troll: { get grupp() { return TR.grupp; }, stall: t => { TR.stall(t, { ...trL(t), blink: [0.25, 1.85] }); TR.grupp.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), -0.45);   /* nosen lite mot oss och kameran uppifrån, annars syns vingarna bara från kanten */ const p = TR.grupp.position; window.VAG = [p.z * TPX, -p.y * TPX]; }, mitt: t => { const p = trL(t).p; return [0, p.y, p.z]; }, hojd: 1.4, ner: 0.5, ank: t => { const p = trL(t).p; return [0, p.y, p.z]; } } };
  VEM['troll-j'] = VEM['troll-5'] = VEM.troll; VEM['flyg-g'] = VEM['flyg-5'] = VEM.flyg; VEM['flyg-i'] = { grupp: FG, stall: flyg, mitt: () => [0, 0, 0], hojd: 2.3, nert: t => 0.42 - 0.52 * IU(t), ank: () => [0, 0, 0] }; VEM.lilla = { grupp: LILLA.grp, stall: lilla, mitt: t => [0, 0.66, zl(t)], hojd: 2.0, ner: 0.1, ank: t => [0, 0, zl(t)] };
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g2 = c.getContext('2d'); g2.filter = r.domElement.style.filter;   // samma färgfilter som filmen (&ljus)
  scen.background = null; scen.fog = null; r.setClearColor(0x000000, 0); scen.onBeforeRender = () => {}; r.shadowMap.enabled = false;
  window.LAGER_BILD = (vem, t) => { const V = VEM[vem], m = new THREE.Vector3(...V.mitt(t)), AV = 14; V.stall(t); kam.clearViewOffset(); kam.zoom = 1; kam.near = 1; kam.far = 40; kam.fov = 2 * Math.atan(V.hojd / 2 / AV) / RG; kam.updateProjectionMatrix();
    const ner = V.nert?.(t) ?? V.ner; kam.position.copy(m).add(new THREE.Vector3(-Math.cos(ner), Math.sin(ner), 0).multiplyScalar(AV)); kam.lookAt(m); kam.updateMatrixWorld(true); for (const o of scen.children) o.visible = o === V.grupp || !!o.isLight; if (V.grupp === FG) F.syns(kam);
    scen.updateMatrixWorld(true); r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (vem === 'rosa') ansikte(); if (vem === 'lilla') ansikteLilla(); g2.clearRect(0, 0, W, H); g2.drawImage(r.domElement, 0, 0); if (vem === 'rosa' || vem === 'lilla') g2.drawImage(lager2d, 0, 0);
    w.set(...V.ank(t)).project(kam); window.ANKARE = [(w.x + 1) / 2 * W, (1 - w.y) / 2 * H, H / V.hojd]; return c.toDataURL('image/png'); };
  window.KLAR = true; }
