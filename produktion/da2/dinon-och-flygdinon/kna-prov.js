  // Stillbildsprov: ägget i rosa dinons knä (granskning-a.md, scen 8–10). Läggs in i film.js före "En bildruta" och byter ut alla scener mot stillbilder, en per sekund.
  // Rattar: &rp=[…] &ut= &fl= sittposen · &az= hur långt framför magen ägget ligger (m)
  { for (const A of [SC, STEG, JPASS, MARKEN, MALIN, L_]) A.length = 0; if (typeof STN !== "undefined") STN.length = 0; RING_T = 1e9; HEJ = 1e9;
    const ZK = zAv(A_) - 0.75;   // platsen strax nedanför kullen
    const sitt = (t, { z = ZK, rot = 0, nick = 0, vand = 12, sned = 0, brost = 0, sv = 0, rp, ut, fl }) => { vila(); hel.visible = true; hel.scale.setScalar(1); hel.rotation.order = 'YXZ';
      vrid('frontLeg.L_01', rp[1], 0, ut); vrid('frontLeg.R_01', rp[1], 0, -ut); for (const n of ['rearLeg.L_01', 'rearLwr.R']) vrid(n, rp[2], 0, 0); for (const n of ['rearHorselink.L', 'rearHorselink.R']) vrid(n, rp[3], 0, 0); for (const n of ['frontLwr.L', 'frontLwr.R']) vrid(n, fl, 0, 0);
      DEL(rp[0] / RG * 0.9 + nick, 38 - vand, sned); vrid('chest', brost * RG, 0, 0); SVR.forEach((n, i) => vrid(n, rp[4], sv * RG, 0));
      hel.rotation.set(-rp[0], rot, 0); hel.position.set(0, 1, z); hel.updateMatrixWorld(true); let m = 9; for (const i of punkter()) m = Math.min(m, i.y); hel.position.y += 0.012 - m; hel.updateMatrixWorld(true);
      SKO ??= skuggaF.material.opacity; skuggaF.visible = true; skuggaF.material.opacity = SKO; skuggaF.position.set(0, 0.004, z); for (const o of RSK) o.castShadow = true; };
    const punkter = () => { hel.updateMatrixWorld(true); kropp.skeleton.update(); return RI.map(i => { kropp.getVertexPosition(i, w); return w.clone().applyMatrix4(kropp.matrixWorld); }); };
    let KNA = null; const MAGE = {};
    // ägget mot magen: magens främsta punkt i mittplanet på äggets höjd, mätt i kroppens egen riktning
    const iKna = (rot, z, { az = n_('az', 0), ax = n_('ax', 0), ay = n_('ay', 0), xd = n_('xd', 0), th = 0.12 } = {}) => { const fr = new THREE.Vector3(sin(rot), 0, cos(rot)), si = new THREE.Vector3(cos(rot), 0, -sin(rot)), C = new THREE.Vector3(0, 0, z);
      let mage = MAGE[rot]; if (mage === undefined) { mage = -9; for (const p of punkter()) { const d = p.sub(C); if (Math.abs(d.dot(si)) < 0.05 && p.y > 0.15 && p.y < 0.45) mage = Math.max(mage, d.dot(fr)); } MAGE[rot] = mage; }   // mäts en gång per vridning, med lyft huvud
      const P = C.addScaledVector(fr, mage + AB + az).addScaledVector(si, ax); stallAgg(HJ, P.z, AA - 0.01 + ay, th, { x: P.x, xd }); aggSk(P.z, P.x); KNA = P.clone(); };
    // hur djupt kroppen går in i ägget som en riktig 3D-form (cm), och nosens vinkel: så långt ner som går utan att huvudet rör skalet
    const inne = () => { const E = new THREE.Vector3(KNA.x, AA, KNA.z); let d = 0; for (const p of punkter()) { p.sub(E); d = Math.max(d, 1 - Math.hypot(p.x / AB, p.y / AA, p.z / AB)); } return +(100 * d * AB).toFixed(1); };
    /* rp: lutning, framben bakåt, bakben fram, bakfot, svans (efter avsnitt 6:s sittR) · ut: frambenen isär · fl: framfoten platt mot marken */
    const PO = { rp: JSON.parse(q.get('rp') ?? '[0.3,-0.45,-1.5,1.8,0.13]'), ut: n_('ut', 0.4), fl: n_('fl', 0.75) }, PROFIL = { az: n_('az', -0.02), xd: -0.15 }, KVIST = {};
    const nosMot = (rot, P, kna) => { let nk = 20; const d0 = (sitt(0, { ...PO, ...P, rot, nick: 20 }), iKna(rot, ZK, kna), inne()); for (; nk < 110; nk += 3) { sitt(0, { ...PO, ...P, rot, nick: nk + 3 }); if (inne() > d0 + 0.3) break; } KVIST[rot] = [nk, d0]; return nk; };
    const NP = nosMot(0, { vand: 14 }, PROFIL);
    const prov = [
      [SLUTT, 0, { ...PO, nick: 14, vand: 14, kna: PROFIL }, () => { UT.forv = 0.7; }],
      [K(0.75, ZK + 0.25, 2.6), 0, { ...PO, nick: 26, vand: 16, kna: PROFIL }, () => { UT.leende = 0.9; }],
      [K(0.75, ZK + 0.25, 2.6), 0, { sta: 1, nick: 18, vand: 16, kna: PROFIL }, () => { UT.forv = 0.7; }],
      [K(0.75, ZK + 0.3, 1.95), 0, { ...PO, nick: NP, vand: 14, kna: PROFIL }, () => { UT.leende = 1; UT.glad = 1; }],
    ];
    SC.push({ a: 4, b: 5, kam: [[4, K(BO.kant + 0.2, BO.z - 0.1, 2.4)]], f: t => { utanRosa(); iBo(0, t); } });   // boet med alla tre äggen
    prov.forEach(([k, rot, P, u], i) => SC.push({ a: i, b: i + 1, kam: [[i, k]], f: t => { sitt(t, { rot, ...P, ...(P.sta ? PO : {}) }); u(); iKna(rot, ZK, P.kna); if (P.sta) rosaP(t, { z: ZK - 0.25, nick: P.nick, vand: P.vand }); } })); T = 5; prov.forEach((_, i) => { if (!prov[i][2].sta) { sitt(0, { rot: prov[i][1], ...prov[i][2] }); iKna(prov[i][1], ZK, prov[i][2].kna); KVIST['bild' + i] = { inne_cm: inne(), agg_minus_kropp: +(KNA.z - hel.position.z).toFixed(3), kropp_y: +hel.position.y.toFixed(3), agg_y: +(AA - 0.01).toFixed(3), AA, AB: +AB.toFixed(3), bas_y: BAS_Y, kropp_z: +hel.position.z.toFixed(3), A_z: +zAv(A_).toFixed(3) }; } }); console.error('KNA ' + JSON.stringify(KVIST)); }
