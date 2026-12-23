// Dinoland 6, God natt, dinon: stillbildsprov av kvällsljuset. Körs sist i bas.html:s modul (se prov.html), så scenens namn (hel, LILLA, mark, kam …) gäller här.
// Bildens nummer är tiden:   0–2 A gyllene kväll · 3–5 B rosa och violett skymning · 6–8 C från guld till violett (guld, rosa, violett)
// inom varje ljus:           lilla dinon gäspar · bladet landar medan kritan ritar nästa · alla tre sover
// Bara stillbilder. Bladen är platshållare i kod, inte Flow-bilder. 9–11: samma tre bilder i standardljuset, att jämföra med.
{ const Z0 = -9, TB = 122 /* lilla dinon står lugnt på marken i avsnitt 1 */, s0 = window.seek, PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  let fro = 5; const slump = () => (fro = (fro * 16807) % 2147483647) / 2147483647;
  const duk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); };
  const tex = g => { const t = new THREE.CanvasTexture(g.canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };

  // ---- ljusen ---- himmel: [höjd 0 överst – 1 horisonten, färg]; sol: [x, y, radie] i himmelsbilden (0–1, radien av höjden), bakom kullarna.
  // kulle, ang, dino, blad: färgen multipliceras. under: ljust underlag bakom kritans linje på mörk äng (kritan-ritar.js). pol: den varma ljuspölen på marken. skugga: [färg, styrka], solR: varifrån skuggan kastas
  const GULD = { himmel: [[0, '#f6b9a6'], [0.35, '#fbc58c'], [0.7, '#ffd98a'], [1, '#fff0b8']], sol: [0.47, 0.8, 0.1], glod: 'rgba(255,214,110,', kulle: '#ffe2a0', ang: '#fff0bc', dino: '#fff6e2', pol: ['#ffdf80', 0.8], skugga: ['#5a4214', 0.4], solR: [2.2, 1.7, 1.2] };
  const ROSA = { himmel: [[0, '#c99ad6'], [0.4, '#ee9fc4'], [0.75, '#ffb3ac'], [1, '#ffd9b0']], glod: 'rgba(255,205,160,', kulle: '#ccc0ec', ang: '#cfdcd4', dino: '#fdeef6', pol: ['#fff0d0', 0.25], blad: [1.12, 1.12, 0.95], under: 0.45, skugga: ['#43305a', 0.3], solR: [1, 4, 1] };
  const SKYM = { himmel: [[0, '#8f7cc6'], [0.4, '#c48cc8'], [0.75, '#f3a0b8'], [1, '#ffc9ae']], glod: 'rgba(255,190,170,', kulle: '#a3a8ea', ang: '#a6cdce', dino: '#f3e6f8', pol: ['#d8e8c8', 0.25], blad: [1.12, 1.12, 1], under: 0.6, skugga: ['#33285a', 0.32], solR: [1, 4, 1] };
  const VIOL = { himmel: [[0, '#6a62ae'], [0.45, '#9a7cc4'], [0.8, '#cf93c8'], [1, '#f0b4c0']], glod: 'rgba(240,180,200,', kulle: '#8c94de', ang: '#8fb6cc', dino: '#e9def6', pol: ['#b8d0e8', 0.25], blad: [1.05, 1.08, 1.05], under: 0.6, skugga: ['#2a2458', 0.34], solR: [1, 4, 1] };
  const LJUSEN = [GULD, GULD, GULD, SKYM, SKYM, SKYM, GULD, ROSA, VIOL, null, null, null];

  // himlen byts i fondens egen bild: där bilden är himmel (inte grön) kommer den nya toningen, med kritstrukturen kvar; kullarna och träden tonas
  const F0 = FOND.material.map, FB = F0.image.width, FH = Math.round(F0.image.height * F0.repeat.y), KAL = duk(FB, FH); KAL.drawImage(F0.image, 0, 0); const KPX = KAL.getImageData(0, 0, FB, FH).data;
  const FONDER = new Map(), rgb = f => { const c = new THREE.Color(f); return [c.r, c.g, c.b].map(v => new THREE.Color(v, v, v).convertLinearToSRGB().r); };
  function fondBild(L) { if (FONDER.has(L)) return FONDER.get(L);
    const g = duk(FB, FH), gr = g.createLinearGradient(0, 0, 0, FH * 0.92); L.himmel.forEach(([u, f]) => gr.addColorStop(u, f)); g.fillStyle = gr; g.fillRect(0, 0, FB, FH);
    const [sx, sy, sr] = L.sol ?? [0.47, 1, 0], X = sx * FB, Y = sy * FH, gl = g.createRadialGradient(X, Y, 0, X, Y, FH * 1.1); gl.addColorStop(0, L.glod + '0.85)'); gl.addColorStop(0.4, L.glod + '0.35)'); gl.addColorStop(1, L.glod + '0)'); g.fillStyle = gl; g.fillRect(0, 0, FB, FH);
    if (sr) { g.fillStyle = '#fff3b0'; g.beginPath(); for (let a = 0; a < 2 * PI; a += 0.05) { const R = sr * FH * (1 + 0.012 * Math.sin(5 * a) + 0.008 * Math.sin(13 * a)); g.lineTo(X + R * Math.cos(a), Y + R * Math.sin(a)); } g.fill(); }
    const b = g.getImageData(0, 0, FB, FH), d = b.data, k = rgb(L.kulle);
    for (let y = 0; y < FH; y++) { let m = 0, n = 0; for (let x = 0; x < FB; x += 8) { const i = 4 * (y * FB + x); if (KPX[i] > KPX[i + 1] - 2 && KPX[i] > 225) { m += KPX[i + 1]; n++; } } m = n ? m / n : 0;
      for (let x = 0; x < FB; x++) { const i = 4 * (y * FB + x), h = Math.min(1, Math.max(0, (KPX[i] - 190) / 50)) * Math.min(1, Math.max(0, (KPX[i] - KPX[i + 1] + 6) / 8)), s = m ? 1 + 0.8 * (KPX[i + 1] / m - 1) : 1;   // h: himmel; s: kritans struktur
        for (let c = 0; c < 3; c++) d[i + c] = Math.min(255, d[i + c] * s) * h + KPX[i + c] * k[c] * (1 - h); } }
    g.putImageData(b, 0, 0); const t = tex(g); FONDER.set(L, t); return t; }
  const F0R = [F0.repeat.y, F0.offset.y], solYta = FOND.children.find(o => o.material.blending === THREE.AdditiveBlending), himmelOv = FOND.children.find(o => o.geometry.parameters.height === 400), POL = scen.children.find(o => o.geometry?.parameters?.width === 22);
  const skuggYta = scen.children.find(o => o.material?.isShadowMaterial), SK0 = [skuggYta.material.color.clone(), skuggYta.material.opacity], DIM = scen.fog.color.clone(), HIM0 = himmelOv.material.color.clone();
  const tuvor = scen.children.filter(o => o.isSprite), gang = f => new THREE.Color(f ?? '#ffffff');
  function ljus(L) { FOND.material.map = L ? fondBild(L) : F0; FOND.material.needsUpdate = true; solYta.visible = !L; himmelOv.material.color.copy(L ? gang(L.himmel[0][1]) : HIM0);
    const a = gang(L?.ang); mark.material.color.copy(a); scen.fog.color.copy(DIM).multiply(a); scen.background = scen.fog.color; tuvor.forEach(o => o.material.color.copy(a)); for (const D of window.DINOR ?? []) D.rot.visible = false;
    for (const m of [kropp, ...LILLA.km]) m.material.color.copy(gang(L?.dino)); TROLL.grupp.traverse(o => { if (o.isMesh && o.material.color && !o.userData.f0) o.userData.f0 = o.material.color.clone(); if (o.userData.f0) o.material.color.copy(o.userData.f0).multiply(gang(L?.dino)); });
    POL.material.color.copy(gang(L?.pol[0])); POL.material.opacity = L ? L.pol[1] : 1; POL.position.set(0.6, 0.001, Z0);
    skuggYta.material.color.copy(L ? gang(L.skugga[0]) : SK0[0]); skuggYta.material.opacity = L ? L.skugga[1] : SK0[1];
    for (const m of BLAD) m.material.color.set(...(L?.blad ?? [1, 1, 1])); sol.position.set(0, 0, Z0).add(L ? V3(...L.solR).setLength(5.4) : SOL_OFF); sol.target.position.set(0, 0, Z0); sol.target.updateMatrixWorld(); }

  // ---- bladen ---- formen i en 1000 × 620-bild: spetsen åt vänster, skaftet åt höger. Samma drag ritas av kritan
  const KONT = 'M70 316 C150 150 330 60 560 66 C760 72 890 170 926 306 C892 450 760 552 556 556 C330 560 150 470 70 316 Z', NERV = ['M930 308 C700 296 380 300 130 316', ...[[300, 0], [450, 0], [610, 0], [760, 0], [300, 1], [450, 1], [610, 1], [760, 1]].map(([x, n]) => `M${x} 304 Q${x - 60} ${n ? 390 : 215} ${x - 120 + (x - 300) * 0.05} ${n ? 440 + (x - 300) * 0.12 : 170 - (x - 300) * 0.12}`)];
  const GRON = '#5fae4e', MORK = '#2f6b35', bladBild = (GRON, KONT, lw = 9) => { const g = duk(1000, 620), K = new Path2D(KONT); g.fillStyle = GRON; g.fill(K); g.save(); g.clip(K);
    for (let i = 0; i < 420; i++) { const x = slump() * 1000, y = slump() * 620, l = 40 + 90 * slump(); g.strokeStyle = slump() < 0.5 ? 'rgba(122,196,96,0.28)' : 'rgba(62,132,62,0.2)'; g.lineWidth = 3 + 5 * slump(); g.beginPath(); g.moveTo(x, y); g.lineTo(x - l, y + (y < 310 ? -0.6 : 0.6) * l); g.stroke(); }
    g.restore(); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = MORK; g.lineWidth = lw; g.stroke(K); g.lineWidth = 8; g.stroke(new Path2D(NERV[0])); g.lineWidth = 5; g.globalAlpha = 0.75; NERV.slice(1).forEach(d => g.stroke(new Path2D(d))); return tex(g); }, bladTex = bladBild(GRON, KONT);
  const TACK_TEX = bladBild('#82c763', 'M40 312 C80 110 330 20 640 24 C820 26 940 40 975 70 C990 230 990 390 975 550 C940 580 820 594 640 596 C330 600 80 510 40 312 Z', 5);   // täcket: ljusare än sängen, bred kant vid huvudena
  const BLAD = [], blad = (geo, map = bladTex) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, vertexColors: true, transparent: true, alphaTest: 0.5, fog: false })); m.renderOrder = 8; m.castShadow = true; m.visible = false; scen.add(m); BLAD.push(m); return m; };
  // en yta x × z med höjden hojd(x, z); skuggas i hörnen efter lutningen, ljusast uppåt
  function yta3(cx, cz, bx, bz, hojd, n = 70, vrid = 0, zm = (x, z) => z) { const g = new THREE.PlaneGeometry(1, 1, n, n), p = g.attributes.position, uv = g.attributes.uv, f = [];
    for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i), x = v * bx, z = u * bz, X = cx + x * Math.cos(vrid) + z * Math.sin(vrid), Z = zm(X, cz - x * Math.sin(vrid) + z * Math.cos(vrid)); p.setXYZ(i, X, hojd(X, Z, v, u), Z); uv.setXY(i, u + 0.5, 0.5 + v); }
    g.computeVertexNormals(); const nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const y = Math.abs(nn.getY(i)), s = 0.7 + 0.32 * y ** 1.5; f.push(s, s, s); } g.setAttribute('color', new THREE.Float32BufferAttribute(f, 3)); return g; }
  // sängen: 3 cm tjock i bild, kanterna lite uppåt
  const SANG = [-0.3, Z0 - 0.45, 2.5, 3.0], sangH = (x, z, v, u) => 0.03 + 0.12 * Math.max(0, 4 * (u * u + v * v) - 0.45) ** 1.3, SK_B = blad(yta3(...SANG, sangH, 50)), SANG_L = blad(yta3(0.05, Z0, 1.5, 2.3, sangH, 50, 0.25));
  // kudden: ett hoprullat blad tvärs över sängens huvudände, med snirkel i ändarna
  const KR = 0.26, KUDDE = (() => { const g = duk(512, 256); g.fillStyle = '#6fbb58'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 200; i++) { g.strokeStyle = slump() < 0.5 ? 'rgba(140,208,110,0.35)' : 'rgba(62,132,62,0.22)'; g.lineWidth = 3 + 4 * slump(); const x = slump() * 512, y = slump() * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 50, y + 18); g.stroke(); } g.strokeStyle = MORK; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 150); g.bezierCurveTo(170, 130, 340, 168, 512, 150); g.stroke();
    const geo = new THREE.CapsuleGeometry(KR, 0.8, 12, 40), n = geo.attributes.normal, f = []; for (let i = 0; i < n.count; i++) { const s = 0.78 + 0.24 * Math.max(0, n.getX(i) * -0.5 + 0.6 * Math.abs(n.getZ(i))); f.push(s, s, s); } geo.setAttribute('color', new THREE.Float32BufferAttribute(f, 3)); const m = blad(geo, tex(g)); 
    const kant = new THREE.Mesh(new THREE.CapsuleGeometry(KR + 0.012, 0.8, 12, 40), new THREE.MeshBasicMaterial({ color: MORK, side: THREE.BackSide, transparent: true })); kant.renderOrder = 7; m.add(kant); return m; })();
  // täcket: faller över kropparna. Höjden är kropparnas högsta punkt i varje ruta, sedan spänns duken däremellan (aldrig under kropparna, så inget sticker igenom)
  let TACKE = null; function tacke(x0, x1, z0, kant) { const z1 = kant(x0), N = 90, hx = i => x0 + (x1 - x0) * i / N, hz = j => z0 + (z1 - z0) * j / N, H0 = new Float32Array((N + 1) ** 2).fill(0.05), v = V3(), R = 3;
    for (const m of [kropp, ...LILLA.km]) { m.skeleton.update(); m.updateMatrixWorld(true); const n = m.geometry.attributes.position.count; for (let i = 0; i < n; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); const a = Math.round((v.x - x0) / (x1 - x0) * N), b = Math.round((v.z - z0) / (z1 - z0) * N);
      for (let k = -R; k <= R; k++) for (let l = -R; l <= R; l++) { const p = a + k, q2 = b + l; if (p >= 0 && q2 >= 0 && p <= N && q2 <= N && k * k + l * l <= R * R + 1) { const o = p * (N + 1) + q2; if (v.y + 0.035 > H0[o]) H0[o] = v.y + 0.035; } } } }
    let H1 = H0.slice(); for (let k = 0; k < 60; k++) { const U = H1.slice(); for (let a = 1; a < N; a++) for (let b = 1; b < N; b++) { const o = a * (N + 1) + b; U[o] = Math.max(H0[o], (H1[o - 1] + H1[o + 1] + H1[o - N - 1] + H1[o + N + 1]) / 4); } H1 = U; }
    const hojd = (x, z) => H1[Math.round((x - x0) / (x1 - x0) * N) * (N + 1) + Math.round((z - z0) / (z1 - z0) * N)], geo = yta3((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0, hojd, N, 0, (x, z) => z0 + (z - z0) / (z1 - z0) * (kant(x) - z0)); if (TACKE) TACKE.geometry = geo; else { TACKE = blad(geo, TACK_TEX); TACKE.renderOrder = 12; } }

  // ---- figurerna ----
  const RY = V3(0, 1, 0), hk = new THREE.Quaternion(), pk = new THREE.Quaternion();
  // huvudet vrids så att ansiktet pekar längs fram med hjässan mot upp (världen); halsen tar andelen hals av vridningen
  function huvud(B, hals, topp, ogon, nos, uppB, fram, upp, andel = 0.45) { const bas = (f, u) => { const z = f.clone().normalize(), x = V3().crossVectors(u, z).normalize(), y = V3().crossVectors(z, x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
    for (const [n, a] of [[hals, andel], [topp, 1]]) { const f = nos().sub(ogon()), dq = bas(fram, upp).multiply(bas(f, uppB()).invert()), b = B[n]; hk.identity().slerp(dq, a); b.getWorldQuaternion(pk); const ny = hk.clone().multiply(pk); b.parent.getWorldQuaternion(pk); b.quaternion.copy(pk.invert().multiply(ny)); hel.updateMatrixWorld(true); LILLA.grp.updateMatrixWorld(true); } }
  const sank = (b, a) => { b.getWorldQuaternion(pk); const ny = hk.setFromAxisAngle(V3(0, 0, 1), -a).multiply(pk).clone(); b.parent.getWorldQuaternion(pk); b.quaternion.copy(pk.invert().multiply(ny)); hel.updateMatrixWorld(true); LILLA.grp.updateMatrixWorld(true); };   // halsen ner mot kudden (rad)
  const sidaR = () => varld(OGON[0])[0].sub(varld(OGON[1])[0]), sidaL = () => varld(LILLA.OGON[0])[0].sub(varld(LILLA.OGON[1])[0]), RO = () => ogonMitt(), upR = () => { const s = sidaR(), u = V3().crossVectors(nosen().sub(RO()), s); return u.y * 1 && u.dot(HJ_R()) < 0 ? u.negate() : u; }, upL = () => { const s = sidaL(), u = V3().crossVectors(lillaNos().sub(lillaOgon()), s); return u.dot(HJ_L()) < 0 ? u.negate() : u; };
  const hjassa = (b, o) => { const q0 = b.getWorldQuaternion(new THREE.Quaternion()).invert(), l = RY.clone().applyQuaternion(q0); return () => l.clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion())); };   // huvudets uppåt, ur viloläget
  vila(); hel.updateMatrixWorld(true); const HJ_R = hjassa(BEN.head); for (const n in LILLA.B) LILLA.B[n].quaternion.copy(LILLA.V[n]); LILLA.grp.rotation.set(0, 0, 0); LILLA.grp.updateMatrixWorld(true); const HJ_L = hjassa(LILLA.B.neck1);
  const AVM = [AV.b, AV.h], bage = (y, up, f, lw) => { const rv = Math.hypot(...y.v), ru = Math.hypot(...y.u); if (ru / rv < 0.15) return; const s = y.v[1] < 0 ? 1 : -1, P = a => [y.c[0] + y.u[0] * Math.cos(a) - s * y.v[0] * Math.sin(a) * up, y.c[1] + y.u[1] * Math.cos(a) - s * y.v[1] * Math.sin(a) * up]; ctx.strokeStyle = f; ctx.lineWidth = Math.max(2, rv * lw); ctx.lineCap = 'round'; ctx.beginPath(); for (let a = 0.05; a <= 0.951; a += 0.05) ctx.lineTo(...P(a * PI)); ctx.stroke(); };
  function ansikten(sover) { if (!sover) { ansikte(); ansikteLilla(); return; }   // sovögonen: en lugn båge neråt (Öppet 3 i manuset), inte blinkstrecket
    AV.b = AV.h = 1e-4; ansikte(); [AV.b, AV.h] = AVM; for (const k of OGON) { const y = yta(...varld(k), AVM[0] * S, AVM[1] * S); if (y.synlig) bage(y, 0.62, '#5a1238', 0.3); } sudda([LILLA.grp, TROLL.grupp]); BLINK_L = 0; const S1 = LILLA.S, o = LILLA.OGON.map(k => k.p.clone()); LILLA.OGON.forEach(k => k.p.addScaledVector(k.n, -9)); ansikteLilla(); LILLA.OGON.forEach((k, i) => k.p.copy(o[i]));
    for (const k of LILLA.OGON) { const y = yta(...varld(k), 0.047 * S1, 0.058 * S1); if (y.synlig) bage(y, 0.62, '#1d1416', 0.32); } }

  // det som skymmer ett ansikte (lilla dinon, trollsländan) suddas ur 2D-ansiktet bakom (samma sak som i avsnitt 2)
  const MASK = duk(W, H); function sudda(objs) { const bg = scen.background, dolda = scen.children.filter(o => o.visible && !o.isLight && !objs.includes(o)); dolda.forEach(o => { o.visible = false; }); scen.background = null; r.setClearColor(0, 0); r.shadowMap.autoUpdate = false; r.render(scen, kam);
    MASK.clearRect(0, 0, W, H); MASK.drawImage(r.domElement, 0, 0, W, H); dolda.forEach(o => { o.visible = true; }); scen.background = bg; r.shadowMap.autoUpdate = true; ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(MASK.canvas, 0, 0); ctx.restore(); }

  // kroppens och huvudets mått i världen
  function matt(ms, ben) { const ut = { kropp: new THREE.Box3(), huvud: new THREE.Box3() }, v = V3(); for (const m of ms) { m.skeleton.update(); m.updateMatrixWorld(true); const bi = m.skeleton.bones.findIndex(b => b.name === ben), I = m.geometry.attributes.skinIndex, J = m.geometry.attributes.skinWeight;
    for (let i = 0; i < I.count; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); let w = 0; for (let k = 0; k < 4; k++) if (I.getComponent(i, k) === bi) w += J.getComponent(i, k); (w > 0.6 ? ut.huvud : ut.kropp).expandByPoint(v); } } return ut; }

  const linje = await linjeFargAv(bladTex.image.toDataURL());
  window.DURATION = 12;
  window.seek = async v => { const n = Math.round(v), L = LJUSEN[n], b = n % 3; await s0(TB);
    for (const m of BLAD) m.visible = false; if (window.KLASE_KORT) window.KLASE_BORT = true; vila(); hel.rotation.set(0, 0, 0); const l = LILLA; l.grp.visible = true; for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = 0; BLINK_L = 0; window.BAR = 0; BARL = 0;
    for (const m in l.B) l.B[m].quaternion.copy(l.V[m]); l.grp.rotation.set(0, 0, 0); l.grp.scale.setScalar(0.9); TROLL.grupp.visible = false; skuggaF.visible = l.skugga.visible = true;
    let mal, dir, bred, h = '';
    if (b === 0) {   // lilla dinon gäspar, rosa dinon tittar på
      stallPa(Z0 - 1.05, 0); hel.position.x = 0.1; l.grp.position.set(0.1, 0, Z0 + 0.75); l.grp.rotation.y = -0.45; l.grp.updateMatrixWorld(true);
      lillaSikta(V3(-3, 1.5, Z0 + 1.3), 1); sikta(lillaOgon(), 1); UTL.oppen = 1.05; UTL.knip = 1; UT.leende = 0.6;
      mal = V3(0, 0.72, Z0 - 0.05); dir = V3(-1, 0.05, 0.12); bred = 3.9; }
    if (b === 1) {   // det första bladet har landat, kritan ritar nästa
      SANG_L.visible = true; stallPa(Z0 - 1.75, 0); hel.position.x = 0.35; l.grp.position.set(-0.25, 0, Z0 + 1.75); l.grp.rotation.y = PI + 0.35; l.grp.updateMatrixWorld(true);
      sikta(V3(-0.6, 0.2, Z0), 0.9); lillaSikta(V3(-0.7, 0.3, Z0), 0.9); UT.leende = UTL.leende = 0.7;
      mal = V3(0, 0.72, Z0); dir = V3(-1, 0.16, 0.1); bred = 5.0; }
    if (b === 2) {   // alla tre sover: på sidan på bladet, huvudena på kudden, täcket över, trollsländan på rosa dinons nos
      SK_B.visible = KUDDE.visible = true; skuggaF.visible = l.skugga.visible = false; const lagg = (g, x, z, y, rz, ry) => { g.rotation.order = 'YXZ'; g.rotation.set(0, ry, rz); g.position.set(x, y, z); g.updateMatrixWorld(true); };
      vik(); lagg(l.grp, -1.05, Z0 - 0.3, 0, -1.48, 0); lagg(hel, -0.32, Z0 - 0.35, 0, -1.48, 0);   // samma håll: rosa dinon bakom lilla dinons rygg, huvudena bredvid varandra
      const FR = V3(-0.3, -0.05, 1).normalize(), UR = V3(0.5, 0.86, 0).normalize(); sank(BEN.neck1, 0.75); sank(l.B.neck_01, 0.12); huvud(BEN, 'neck1', 'head', RO, nosen, upR, FR, UR, 0); huvud(l.B, 'neck_01', 'neck1', lillaOgon, lillaNos, upL, V3(-0.1, -0.05, 1), V3(0.5, 0.86, 0), 0);
      // kropparna ner på bladet; kudden dit huvudena är, så tjock att den når upp till dem
      const kr = [kropp], kl = LILLA.km, M0 = [hel, l.grp].map((g, i) => { const m = matt(i ? kl : kr, i ? 'neck1' : 'head'); g.position.y += 0.05 - m.kropp.min.y; g.updateMatrixWorld(true); return matt(i ? kl : kr, i ? 'neck1' : 'head'); });
      if (q.has("matt")) console.error(JSON.stringify(window.MATT2 = M0.map(m => ({ kropp: [m.kropp.min.toArray(), m.kropp.max.toArray()], huvud: [m.huvud.min.toArray(), m.huvud.max.toArray()] }))));
      { const [a, c] = M0.map(m => m.huvud.getCenter(V3())), d = a.clone().sub(c).setY(0); d.y = 0.22 * d.length();   /* högre i rosa dinons ände: hennes hals räcker inte ner */ KUDDE.rotation.set(0, 0, 0); KUDDE.quaternion.setFromUnitVectors(RY, d.clone().normalize()); KUDDE.position.copy(a).add(c).multiplyScalar(0.5).add(V3(0, 0, 0.03)); KUDDE.position.y = Math.min(...M0.map(m => m.huvud.min.y)) + 0.05 - KR; }
      const hz = Math.min(...M0.map(m => m.huvud.min.z)) - 0.02, hx = M0[1].huvud.min.x - 0.02; tacke(-1.75, 1.45, Z0 - 1.75, x => hz + (M0[1].kropp.max.z + 0.08 - hz) * (1 - mjukk((x - hx + 0.5) / 0.5)));   /* kanten går längre fram över lilla dinons mage och stannar bakom huvudena */ TACKE.visible = true; if (q.has('matt')) { TACKE.geometry.computeBoundingBox(); console.error(JSON.stringify([TACKE.geometry.boundingBox, hz, hx])); } UT.leende = UTL.leende = 0.7;
      const fT = FR.clone().multiplyScalar(0.5).addScaledVector(UR, -0.85).normalize(), nT = FR.clone().multiplyScalar(0.85).addScaledVector(UR, 0.5).normalize(), p = nosen().addScaledVector(nT, 0.05).addScaledVector(UR, 0.24); TROLL.stall(0, { p, rikt: fT, vila: 1 }); TROLL.grupp.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3().crossVectors(nT, fT), nT, fT)); TROLL.lock.value = 1; TROLL.grupp.traverse(o => { if (o.isMesh) o.renderOrder = 13; });
      mal = V3(-0.05, 0.56, Z0); dir = V3(-0.3, 0.165, 1); bred = 3.5; }
    kam.position.copy(mal).addScaledVector(dir.normalize(), bred / (2 * Math.tan(15 * PI / 180) * W / H)); kam.lookAt(mal); kam.clearViewOffset(); kam.updateMatrixWorld();
    ljus(L); if (!L) sol.position.set(0, 0, Z0).add(SOL_OFF); skuggaF.position.set(hel.position.x, 0.003, hel.position.z); l.skugga.position.set(l.grp.position.x, 0.003, l.grp.position.z); l.skugga.rotation.z = l.grp.rotation.y;
    scen.onBeforeRender = () => {}; vandKort(); KORT.forEach(k => { k.visible = false; }); for (const F of FLER) F.m.visible = F.sk.visible = false; KORT_SKUGGOR.forEach(k => { k.visible = false; });
    ctx.clearRect(0, 0, W, H); ansikten(b === 2); r.render(scen, kam);
    if (b === 1) { const A = [980, 215, 0.5], tal = /(-?[\d.]+)[ ,]+(-?[\d.]+)/g, drag = [KONT, NERV[0], ...NERV.slice(1)].map(d => d.replace(tal, (_, x, y) => `${(A[0] - 260 + x * A[2]).toFixed(1)} ${(A[1] - 60 + y * A[2]).toFixed(1)}`)), R = ritBana(drag, 0.72, { t: 0, under: L?.under ? { farg: '#fff6d8', k: 2.2, op: L.under, blur: 0.4 } : null, farg: linje, attr: `fill="none" stroke="#000" stroke-width="${KRITAN.BRED}" stroke-linecap="round" stroke-linejoin="round"` }); h = R.html + kritaBild(...R.spets, { s: KRITAN.SKALA_SCEN }); }
    ov.innerHTML = h; };
  function vik() { const g = PI / 180; for (const k of ['frontLeg.L_01', 'frontLeg.R_01']) vrid(k, 0.6, 0, 0);   // framtassarna bakåt under täcket, inte mot lilla dinons huvud
    for (const k of ['frontLwr.L', 'frontLwr.R']) vrid(k, 0.5, 0, 0); for (const k of ['rearLeg.L_01', 'rearLwr.R']) vrid(k, 0.35, 0, 0); for (const k of ['rearHorselink.L', 'rearHorselink.R']) vrid(k, 0.4, 0, 0); ['tail_01', 'tail3', 'tail4', 'tail_04'].forEach(k => vrid(k, 0, 0.12, 0)); }
  Object.defineProperty(window, "MATT", { get: () => window.MATT2 });
}
