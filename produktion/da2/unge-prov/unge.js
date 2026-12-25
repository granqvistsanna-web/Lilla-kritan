  // ================= Ungen: egen modell ur Flow och Meshy (produktion/meshy-prov/da2-flygodleunge/) =================
  const UM = '../../meshy-prov/da2-flygodleunge/', { skapaFlygunge } = await import(new URL(UM + 'flygunge.js', location.href)), { kritLik, konturLik } = await import(new URL(UM + 'kritlik.js', location.href));
  const matt = g => { g.computeBoundingBox(); return Math.max(...g.boundingBox.getSize(new THREE.Vector3()).toArray()); }, RS = matt(kropp.geometry) * kropp.getWorldScale(new THREE.Vector3()).y;   // rosa dinons längd i scenen
  const US = n_('us', 0.38), kontur = '#8c3f24', KM = n_('km', 1);   // skala: ungen är 72 cm hög, som ägget
  const U = await skapaFlygunge(THREE, { GLTFLoader, mergeVertices, kroppMat: (T, g) => kritLik(kritKropp({ map: plattTextur(T.image) }, g), n_('ku', 1.9) * US * matt(g) / RS, n_('ks', 1.5)), konturMat: () => konturLik(konturMaterial(new THREE.Color(kontur)), US, n_('uk', 0.0065)) });
  if (KM) F.kropp.material = kritLik(kritKropp({ map: F.kropp.material.map }, F.geo), KM * FS * matt(F.geo) / RS);   // mamman får samma krita (&km=0: som förut)
  const UG = U.hel; UG.scale.setScalar(US); const UY = new THREE.Group(); UY.add(UG); scen.add(UY); UY.visible = false;
  const stall = (z, y, rot, x = 0) => { UY.visible = true; UY.position.set(x, y, z); UY.rotation.set(0, rot, 0); UY.scale.setScalar(1); UG.scale.multiplyScalar(US); UY.updateMatrixWorld(true); U.syns(kam); };   // efter posen: posen sätter hel.scale (hoppets hopklämning)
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
  scen.traverse(o => { if (o.isSprite) o.material.depthTest = true; });   // grästuvorna ritas annars över ansiktet
  U.kropp.traverse(o => { if (o.isSkinnedMesh) SKINN.push(o); }); SC.length = STEG.length = JPASS.length = STN.length = MARKEN.length = MALIN.length = 0; RING_T = 1e9;
  const bild = (kamera, f, langd = 1) => { const a = SC.length ? SC.at(-1).b : 0; SC.push({ a, b: a + langd, kam: [[a, kamera]], f: t => { UY.visible = false; skU.visible = false; for (const k in SKAL) SKAL[k].visible = false; f(t, (t - a) / langd); }, alla: 1 }); };
  const skU = skuggaF.clone(); skU.material = skuggaF.material.clone(); skU.scale.multiplyScalar(n_('sks', 0.36)); skU.visible = false; scen.add(skU); const skugga = (z, x = 0, y = 0, a = 1) => { skU.visible = true; skU.material.opacity = SKA0 * a; skU.position.set(x, y + 0.004, z); };
  const UZ = n_('uz', -5.5), tom = () => utanRosa(), vp = (x, y, z) => new THREE.Vector3(x, y, z), HATT = [n_('hty', 0.83), n_('htz', -0.06), n_('hts', 0.8)];
  const hatt = (rz = 0.08) => { const h = uHuvud(0, HATT[0], HATT[1]); stallKort(SKAL.topp, h.add(vp(-0.3, 0, 0)), rz, HATT[2]); };
  // 0: ungen ensam, slår ut vingarna
  bild(K(0.38, UZ, 1.2, 0.06), t => { tom(); skugga(UZ); U.sta(t, { vinge: 0.15, bak: 0.05, hand: 0, nick: -0.08 }); U.ansikte({ le: 1, oppen: 0.7 }); stall(UZ, 0, n_('r1', -0.75)); });
  // 1: med mamman vid boet
  bild(K(n_('by', 3.0), BO.z - 0.9, n_('bh', 3.1)), t => { utanRosa(); flygSta(MSZ, MSITT.y, MROT, { ...MSITT, nick: 0.3, le: 1, glad: 0 }); iBo(1, t); iBo(2, t); U.sta(t, { nick: -0.35, vinge: 0, bak: 0.1, hand: 0 }); U.ansikte({ le: 1, oppen: 0.5, titta: [0, 0.6] }); stall(BO.z - n_('uz1', 1.35), BO.kant - n_('uy1', 0.1), n_('r2', -0.45), -1.05); });
  // 2: nos mot näbb, med hatten
  bild(K(0.72, UZ + 0.25, 2.1, 0.05), t => { rosaP(t, { z: UZ - 1.0, putt: 1, nick: n_('rn', -16), vand: 24 }); UT.glad = 0.8; UT.leende = 1; const N = nosen(), z = N.z + n_('uav', 0.33); skugga(z); U.sta(t, { nick: -0.12, vinge: -0.2, bak: 0.3 }); U.ansikte({ le: 1, glad: 1 }); stall(z, 0, MROT); hatt(); });
  // 3: ägget med fötter och ögon möter rosa dinon
  bild(K(0.72, UZ + 0.25, 2.1, 0.05), t => { rosaP(t, { z: UZ - 1.0, putt: 1, nick: -22, vand: 24 }); UT.leende = 1; const N = nosen(), z = N.z + 0.42; skugga(z); stallKort(SKAL.helt, vp(0, AA + 0.09, z), -0.06); stallKort(SKAL.fot, vp(0.01, 0.02 + n_('fy', 0.05), z)); });
  // 4: toppen har lyft, ungen tittar upp ur skalet
  bild(K(0.45, UZ, 1.3, 0.06), t => { tom(); skugga(UZ); U.sta(t, { vinge: -1, bak: 0.5 }); U.ansikte({ le: 1, oppen: 0.45 }); stall(UZ, n_('sy', 0.04), -0.6); stallKort(SKAL.botten, vp(-0.34, AA, UZ), 0, n_('sbs', 1.12)); hatt(-0.1); });
  // 5: alla tre bredvid varandra i närbild: samma krita?
  bild(K(1.15, UZ + 0.2, 3.0, 0.05), t => { rosaP(t, { z: UZ - 1.5, vand: 20 }); flygSta(UZ + 1.9, 0, MROT, { nick: 0.25, le: 1 }); skugga(UZ + 0.35); U.sta(t, { vinge: -0.3 }); U.ansikte({ le: 1 }); stall(UZ + 0.35, 0, -0.9); });
  // &ror: rörelserna i följd i stället för stillbilderna
  if (q.has('ror')) { SC.length = 0; const ZR = UZ - 0.55, blink = t => (t % 2.7 > 2.58 ? 1 : 0), halv = K(0.5, UZ, 1.45, 0.05);
    // 1: vaggar fram som en pingvin (härmar Meshys Penguin Walk), stannar och tittar mot kameran
    bild(halv, t => { tom(); const s = 2.5 * t, z = ZR + U.ga(s, { antal: 9 }) * US, st = s >= 9; if (st) U.sta(t, { vinge: -0.35 }); U.ansikte({ le: 1, oppen: st ? 0.5 : 0.15, blunda: blink(t) }); const z1 = ZR + 8 * U.STEG * US; if (st) { stall(z1, 0, 0); skugga(z1); } else { stall(ZR, 0, 0); skugga(z); } }, 4.4);
    // 2: tre glada hopp framåt
    bild(halv, (t, u) => { tom(); const T = u * 3.6, n = Math.min(2, Math.floor(T / 0.9)), f = Math.min(1, T / 0.9 - n), L = 0.75, z = ZR + n * L * US + (T > 2.7 ? L * US : 0), slut = T > 2.7; const d = slut ? (U.sta(t, { vinge: -0.3 }), 0) : U.hoppa(f, { langd: L }) * US; U.ansikte(slut ? { le: 1, oppen: 0.6 } : { le: 1, oppen: 0.6, glad: f > 0.22 && f < 0.8 ? 1 : 0 }); stall(z, 0, 0); skugga(z + d, 0, 0, slut ? 1 : 1 - 0.35 * Math.sin(Math.PI * Math.min(1, Math.max(0, (f - 0.22) / 0.5)))); }, 3.6);
    // 3: flaxar på stället, tar sats men lyfter inte
    bild(halv, (t, u) => { tom(); const e = Math.min(1, u * 5, (1 - u) * 5); U.flaxa(u * 2.6, { styrka: e }); U.ansikte({ le: 1, oppen: 0.7 * e, titta: [0, 0.5] }); stall(UZ, 0, -0.35); skugga(UZ); }, 2.6);
    // 4: ruskar av sig skalet
    bild(halv, (t, u) => { tom(); U.ruska(Math.min(1, u * 1.5)); U.ansikte({ le: 0.8, blunda: u < 0.6 ? 1 : 0, oppen: u > 0.7 ? 0.5 : 0 }); stall(UZ, 0, -0.5); skugga(UZ); }, 1.8);
    // 5: tittar runt: först upp mot mamman, sedan mot kameran, lägger huvudet på sned
    bild(halv, (t, u) => { tom(); const m = (a, b, x) => { x = Math.min(1, Math.max(0, x)); return a + (b - a) * x * x * (3 - 2 * x); }, a = m(0, 1, u * 6) - m(0, 1, u * 6 - 2.6), b = m(0, 1, u * 6 - 3.2); U.sta(t, { nick: -0.42 * a, vand: -0.5 * b, lut: 0.2 * b, vinge: -0.5 + 0.3 * a }); U.ansikte({ le: 1, o: a > 0.6 ? 1 : 0, stor: 1 + 0.08 * a, titta: [0, a], blunda: blink(t + 0.4) }); stall(UZ, 0, -0.3); skugga(UZ); }, 3.4); }
  window.DURATION = SC.at(-1).b; window.LJUD = [];
