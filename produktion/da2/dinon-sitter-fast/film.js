// Dinoland 2, "Dinon sitter fast": hela filmen (grov version, steg 2 i format/dinoland.md). Läggs in sist i bas.html:s modul av index.html.
// Alla z räknas från gropens mitt (Z0). Rosa dinon tittar mot +z (höger i bild), lilla dinon mot −z. Gropens kanter: EH (höger, lilla dinons ände) och EV.
// Tidslinjen räknas ur replikernas längder (rost-langd.json). &form=org (standard) | fot | rund byter gropens form, inget annat behöver ändras.
{   // eget block: namnen här krockar inte med basens
const Z0 = -9, A_ = 2.6 /* större grop (Sanna 23/12: "make the grop more large"): ca 5,4 × 2,8 m, förut 4 × 1,5; djupet kvar så att huvudet syns */, SKJUT = 0.6 /* växer bakåt: kanten mot lilla dinon ligger kvar */, D_ = 1.0, FORM = q.get('form') ?? 'org', pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;
const G = (() => { const A = A_, B = 1.15, D = D_, K = 0.9, N = 96;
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
  const FOT = [[0, 0.75, 1.2], [0, -0.3, 1.05], [-0.75, -1.5, 0.6], [0, -1.9, 0.62], [0.75, -1.5, 0.6]];   // fotspåret: [x, z, radie], hälen mot lilla dinon
  const P = (th, k = 1) => { const c = Math.cos(th), s = Math.sin(th);   // [x, z − Z0]; sin > 0 är änden mot lilla dinon och stockarna
    if (FORM === 'rund') return [B * k * pw(c, 0.5), A * k * pw(s, 0.5) - SKJUT];
    if (FORM === 'fot') { let rr = 0; for (const [cx, cz, R] of FOT) { const b = c * cx + s * cz, d = b * b - (cx * cx + cz * cz - R * R); if (d >= 0) rr = Math.max(rr, b + Math.sqrt(d)); } return [1.3 * k * rr * c, 1.3 * k * rr * s - SKJUT]; }   // ytterkanten av hälen, trampdynan och tre runda tår
    const m = 1 + 0.11 * Math.sin(2 * th + 0.7) + 0.09 * Math.sin(3 * th + 2.1) + 0.05 * Math.sin(5 * th + 0.3);   // ojämn kant, bredare mot stockarna
    const zz = pw(s, 0.68) * (1 + 0.04 * Math.sin(4 * th + 1)); return [B * k * pw(c, 0.68) * m * (1 + 0.25 * s) + 0.18 * k * Math.sin(1.4 * zz + 0.3), A * k * zz - SKJUT]; };   // päronform med en svag böj, inga raka långsidor
  const KB = th => K * (1 + 0.05 * Math.sin(3 * th + 1.3));   // väggen lutar olika mycket runt om
  const skal = (() => { const p = [], uv = [], ix = [], OMK = 9.5 / JM[0];
    for (let i = 0; i <= N; i++) { const th = Math.PI + i / N * 2 * Math.PI, [x, z] = P(th), [xb, zb] = P(th, KB(th)); p.push(x, 0, Z0 + z, xb, -D, Z0 + zb); uv.push(i / N * OMK, 1, i / N * OMK, 1 - D / JM[1]);
      if (i < N) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; })();
  const vagg = new THREE.Mesh(skal, new THREE.MeshBasicMaterial({ map: jord, side: THREE.DoubleSide })); scen.add(vagg);
  const botten = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(Array.from({ length: N }, (_, i) => new THREE.Vector2(...P(i / N * 2 * Math.PI, KB(i / N * 2 * Math.PI))))), 1), new THREE.MeshBasicMaterial({ color: '#6b4630', side: THREE.DoubleSide }));
  botten.rotation.x = Math.PI / 2; botten.position.set(0, -D, Z0); scen.add(botten);   // formens y → världens z
  const punkter = (a, b, n = N) => Array.from({ length: n + 1 }, (_, i) => { const [x, z] = P(a + (b - a) * i / n); return new THREE.Vector2(x, -(Z0 + z)); });
  const R = 2000, markA = (() => { const f = new THREE.Shape([[-R, -R], [R, -R], [R, R], [-R, R]].map(p => new THREE.Vector2(...p))); f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1))); return new THREE.ShapeGeometry(f); })();
  const tra = duk(256, 256, (g, w) => { g.fillStyle = '#e2bb80'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b98a52'; g.lineWidth = 5; for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(w / 2 + 4, w / 2 - 3, i * 20, i * 19, 0.3, 0, 2 * Math.PI); g.stroke(); } g.lineWidth = 12; g.strokeStyle = '#7b4f30'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, 2 * Math.PI); g.stroke(); });
  const ring = (ut, farg, op) => { const f = new THREE.Shape(Array.from({ length: N }, (_, i) => { const th = i / N * 2 * Math.PI, [x, z] = P(th), k = 1 + ut * (1 + 0.5 * Math.sin(4 * th + 2) + 0.35 * Math.sin(7 * th)); return new THREE.Vector2(x * k, -(Z0 + (z + SKJUT) * k - SKJUT)); }));
    f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1))); const m = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ color: farg, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.002; scen.add(m); return m; };
  ring(0.2, '#8fa862', 0.6); ring(0.11, '#a17a52', 0.9);
  const kant = (th, ut) => { const [x, z] = P(th); return new THREE.Vector3(x * (1 + ut), 0, Z0 + (z + SKJUT) * (1 + ut) - SKJUT); };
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
  mark.geometry = markA; mark.material.map.repeat.set(1 / 16, 1 / 16); scen.traverse(o => { if (o.material?.isShadowMaterial) o.geometry = markA; });
  for (const o of scen.children) if (o.isSprite && !o.userData.blomma && Math.hypot(o.position.x / 2.1, (o.position.z - Z0 + SKJUT) / 3.5) < 1) o.visible = false;
  const th = Math.PI / 2; return { EH: P(th)[1], EV: P(-th)[1], VH: P(th, KB(th))[1] - 0.04, P, KB, tra }; })();
const { EH, EV, VH } = G, PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, Z0 + z);
const R = (t, a, b) => mjukk((t - a) / (b - a)), pl = (t, a, b, r = 0.2) => R(t, a, a + r) * (1 - R(t, b - r, b)), puls = (t, a, d) => t > a && t < a + d ? Math.sin(PI * (t - a) / d) : 0;

// ---- stockarna: riktiga cylindrar. Rullningen räknas en gång i små steg: på gräset, över kanten, fritt fall, studs, och rullar till sin plats ----
const RAD = [0.17, 0.31, 0.45], LB = 1.35, ZS = [0, 0, VH - RAD[2]]; ZS[1] = ZS[2] - 2 * Math.sqrt(RAD[2] * RAD[1]); ZS[0] = ZS[1] - 2 * Math.sqrt(RAD[1] * RAD[0]);   // den lilla längst in, så de blir en trappa mot lilla dinon
const LZ = RAD.map(r0 => EH + r0 + 0.32), TOPP = RAD.map(r0 => -D_ + 2 * r0);   // platsen på gräset, ovansidan nere i gropen
const STOCK = RAD.map((rad, i) => { const ma = [new THREE.MeshBasicMaterial({ color: ['#96673f', '#8c5e3a', '#835736'][i] }), new THREE.MeshBasicMaterial({ map: G.tra }), new THREE.MeshBasicMaterial({ map: G.tra })];
  const grp = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, LB, 40), ma), lys = new THREE.Mesh(new THREE.CylinderGeometry(rad + 0.045, rad + 0.045, LB + 0.06, 40), new THREE.MeshBasicMaterial({ color: '#FFD43B', side: THREE.BackSide, transparent: true }));
  // barkstreck längs stocken, så att det syns att den rullar
  for (let j = 0; j < 9; j++) { const a = j / 9 * 2 * PI + 0.3 * Math.sin(j * 7), l = 0.25 + 0.4 * Math.abs(Math.sin(j * 3.1)), s = new THREE.Mesh(new THREE.BoxGeometry(0.012 + 0.012 * rad, l, 0.012 + 0.02 * rad), new THREE.MeshBasicMaterial({ color: '#6b4228' })); s.position.set((rad - 0.002) * Math.cos(a), 0.22 * Math.sin(j * 5.3), (rad - 0.002) * Math.sin(a)); s.rotation.y = -a; m.add(s); }
  m.rotation.z = PI / 2; m.castShadow = true; const rull = new THREE.Group(); rull.add(m); grp.add(rull, lys); lys.rotation.z = PI / 2; grp.visible = false; scen.add(grp); return { grp, rull, m, ma, lys, rad }; });
const RULL = RAD.map((rad, i) => { const dt = 1 / 240, ut = [], v0 = [1.3, 1.2, 1.35][i], g = 9.8; let z = LZ[i], y = rad, v = 0, rot = 0, fas = 0, phi = 0, w = 0, vy = 0, duns = null, tk = 0, za = 0, vlan = 0, T3 = 0;
  for (let k = 0; k < 240 * 6; k++) { ut.push([z, y, rot]);
    if (fas === 0) { v = Math.min(v0, v + (i === 2 ? 9 : 5) * dt); z -= v * dt; rot -= v * dt / rad; if (z <= EH) { fas = 1; w = v / rad; } }
    else if (fas === 1) { w += g / (1.5 * rad) * Math.sin(phi) * dt; phi += w * dt; rot -= w * dt * 1.0; z = EH - rad * Math.sin(phi); y = rad * Math.cos(phi); if (phi > 0.95) { fas = 2; v = w * rad * Math.cos(phi) * 0.75; vy = -w * rad * Math.sin(phi); } }
    else if (fas === 2) { vy -= g * dt; y += vy * dt; z -= v * dt; rot -= v * dt / rad; z = Math.max(z, ZS[i]); if (y <= -D_ + rad) { y = -D_ + rad; if (duns === null) { duns = k * dt; } if (vy < -1.2) { vy = -0.17 * vy; } else { fas = 3; tk = 0; za = z; T3 = Math.max(0.35, 2 * (za - ZS[i]) / Math.max(0.9, v)); } } }
    else { const u = Math.min(1, (tk += dt) / T3), z1 = za + (ZS[i] - za) * (1 - (1 - u) ** 2); rot -= (z - z1) / rad; z = z1; if (u >= 1) break; } }
  return { ut, duns, T: ut.length / 240, over: ut.findIndex(p => p[0] <= EH) / 240, start: () => 0 }; });
const rullLage = (i, s) => RULL[i].ut[Math.max(0, Math.min(RULL[i].ut.length - 1, Math.round(s * 240)))];

// ---- rörelsen: en bana av hopp. H = [{ t: lyfter, T: i luften, z, y, rot, x (landar där), bage, sats: lång ansats, vikt }] efter en startplats ----
// Mellan hoppen står figuren på sin plats: landningen fjädrar, satsen byggs upp (aldrig stel kropp), precis som flerHopp i avsnitt 1.
function lage(H, t) {
  const S = H[0], n = H.findIndex((h, i) => i && t < h.t + h.T), N = n < 0 ? null : H[n], F = N ? H[n - 1] : H.at(-1), f = { rot: 0, x: 0, y: 0, ...F };
  if (N && t >= N.t) { const s = (t - N.t) / N.T, k = N.vikt ?? 1, b = { ...{ rot: f.rot, x: f.x, y: f.y }, ...N }, dh = b.y - f.y, lut = 0.17 * k * Math.cos(PI * s), bg = N.bage ?? 0.3;
    return { z: f.z + (b.z - f.z) * s, x: f.x + (b.x - f.x) * s, y: f.y + dh * s + bg * 4 * s * (1 - s) + 0.3 * Math.max(0, dh) * Math.sin(PI * s), rot: f.rot + (b.rot - f.rot) * mjukk(s), mark: null, luft: Math.sin(PI * s), s, lut, huk: 0, hal: 0.6 * lut, sva: -0.13 * k * Math.cos(PI * s), ben: k * mjukk(Math.min(s, 1 - s) / 0.2) }; }
  const e = F === S ? 9 : t - F.t - F.T, kf = F.vikt ?? 1, dopp = (0.4 + 0.6 * kf) * Math.sin(2 * PI * 1.6 * e) * Math.exp(-6 * e), ut = Math.exp(-7 * e); let c = 0, skjut = 0;
  if (N) { const kv = N.t - t, L = N.sats ?? 0.35, k = kf; skjut = mjukk(1 - kv / 0.12); c = mjukk((L - kv) / Math.min(0.4, 0.75 * L)) * (1 - skjut) * (L > 0.6 ? 1 : 0.65); if (L > 0.6) c *= 0.88 + 0.12 * Math.sin(2 * PI * 2.2 * (L - kv - 0.4)) * mjukk((L - kv - 0.4) / 0.2); }
  const huk = c + 1.5 * dopp, lut = 0.1 * skjut - 0.05 * c - 0.1 * kf * ut; return { z: f.z, x: f.x, y: f.y, rot: f.rot, mark: f.y, luft: 0, huk, lut, hal: 0.3 * c + 0.6 * lut + 0.4 * dopp, sva: 0.14 * c - 0.13 * skjut + 0.13 * kf * ut * Math.cos(2 * PI * 1.3 * e) }; }
const landar = H => H.slice(1).map(h => [h.t, h.t + h.T, h]);

const BENR = [['frontLeg.L_01', 'frontLwr.L', 'frontToe.L'], ['frontLeg.R_01', 'frontLwr.R', 'frontToe.R'], ['rearLeg.L_01', 'rearHorselink.L', 'rearToe.L'], ['rearLwr.R', 'rearHorselink.R', 'rearToe.R']], SVR = ['tail_01', 'tail3', 'tail4', 'tail_04'], SVL = ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05'];
// E (scenens tillägg): huk, tip (nos ner +, upp −, rad), ner (kroppen lägre, bara när gropens kant gömmer den), nick, sned, vift, vand (ansiktet mot kameran), fot (ett framben lyfts), spring (cykler), sv (springets vikt)
function poseR(t, k, E) {
  vila(); hel.rotation.order = 'YXZ'; hel.rotation.z = 0; const huk = Math.max(-0.35, k.huk + (E.huk ?? 0)), l = Math.min(1, k.luft * 1.2);
  if (E.spring !== undefined) klippPa(SPRING, E.spring, E.sv, 0.45);
  else for (const [o, n, f] of BENR) { if (l > 0) BENLYFT(o, n, 0.5 * l); else if (huk > 0) { vrid(o, -26 * RG * huk, 0, 0); vrid(n, 58 * RG * huk, 0, 0); vrid(f, -30 * RG * huk, 0, 0); } }
  if (E.fot > 0) BENLYFT('frontLeg.L_01', 'frontLwr.L', 0.5 * E.fot);
  DEL(12 * huk - 10 * k.luft + 40 * k.hal + (E.nick ?? 0), 38 - (E.vand ?? 12), E.sned ?? 0); vrid('chest', 5 * RG * huk + 1.6 * RG * Math.sin(2 * PI * t / 3.1), 0, 0);
  SVR.forEach((n, i) => vrid(n, -k.sva * 0.7 + (E.svUpp ?? 0), 6 * RG * Math.sin(2 * PI * t / 2.3 - 0.6 * i) + (E.vift ?? 0) * 17 * RG * Math.sin(2 * PI * 1.15 * t - 0.7 * i), 0));
  const tip = (E.tip ?? 0) - k.lut; hel.rotation.y = k.rot; hel.rotation.x = tip;
  if (k.mark !== null) stallPa(Z0 + k.z, k.mark); else hel.position.set(0, STA_Y + k.y, Z0 + k.z);
  hel.position.x = k.x; hel.position.y -= E.ner ?? 0; hel.updateMatrixWorld(true); }
function poseL(t, k, E) { const L = LILLA; L.grp.visible = L.skugga.visible = true; for (const n in L.B) L.B[n].quaternion.copy(L.V[n]);
  const huk = Math.max(-0.35, k.huk + (E.huk ?? 0)), tr = 0.02 * Math.max(0, huk), tip = (E.tip ?? 0) - k.lut; L.grp.rotation.order = 'YXZ'; L.grp.rotation.set(tip, k.rot, 0); L.grp.scale.set(1 + 0.4 * tr, 1 - tr, 1 + 0.4 * tr);
  const fx = Math.sin(k.rot), fz = Math.cos(k.rot), fram = E.fram ?? 0;   // fram: kroppen skjuts fram över fötterna (putten), fötterna står kvar
  L.grp.position.set(k.x + fx * fram, k.y - 0.15 * huk - (E.ner ?? 0), Z0 + k.z + fz * fram); L.grp.updateMatrixWorld(true); const tuck = 0.07 * k.luft;
  lillaIK(f => { const F = L.FOT0[f], fr = F.z > 0, dz = k.ben ? (fr ? 0.1 * Math.sin(PI * k.s) * (2 * k.s - 0.6) : -0.13 * Math.sin(PI * k.s) * (1.4 - 2 * k.s)) * k.ben : 0;
    const r0 = new THREE.Vector3(F.x, 0, F.z + dz).applyAxisAngle(new THREE.Vector3(0, 1, 0), k.rot); r0.x += k.x; r0.z += Z0 + k.z; r0.y = (k.mark !== null ? k.mark - (E.ner ?? 0) : k.y + tuck) + F.y; return r0; }, () => -tip);
  if (k.mark !== null && !E.ner) lillaSula(k.mark);
  vridL('neck_01', 0.5 * ((E.nick ?? 0) * RG + 0.12 * huk + k.hal), 0, 0); vridL('neck1', 0.5 * ((E.nick ?? 0) * RG + 0.12 * huk + k.hal), (E.vand ?? 0) * RG, 0);
  SVL.forEach((n, i) => vridL(n, k.sva + (E.svUpp ?? 0), 0.07 * Math.sin(2 * PI * t / 2.1 - 0.6 * i) + (E.vift ?? 0) * 0.22 * Math.sin(2 * PI * 1.35 * t - 0.6 * i), 0));
  L.grp.updateMatrixWorld(true); L.skugga.position.set(k.x, (k.y < -0.05 && k.mark !== null ? k.mark : k.z < EH && k.x < 0.8 ? -D_ : 0) + 0.004, Z0 + k.z); L.skugga.rotation.z = k.rot; }
// blicken: [t, mål(), vikt] – målen glider över i varandra på 0,45 s, siktningen görs en gång
function blick(t, B, sik) { if (!B?.length) return; const i = B.findLastIndex(b => t >= b[0]); if (i < 0) return; const c = B[i], p = B[i - 1], m = p ? mjukk((t - c[0]) / 0.6) : 1, mc = c[1]?.(t), mp = p?.[1]?.(t);
  const w = (p ? (p[2] ?? 0.7) * (1 - m) : 0) * (mp ? 1 : 0) + (c[2] ?? 0.7) * m * (mc ? 1 : 0), mal = mc && mp ? mp.clone().lerp(mc, m) : mc ?? mp; if (mal) sik(mal, w); }

// ---- replikerna och ljuden samlas medan scenerna läggs ut ----
const L_ = [], MALIN = [], EFF = 'assets/ljud/effekter/', KEY = Object.keys(ROST_L);
const lj = (t, f, vol = 0.8, x = {}) => L_.push({ t, fil: `${EFF}${f.replace(/-\d+$/, '')}/${f}.m4a`, vol, ...x });
const sag = (t, id) => { const k = KEY.find(x => x.startsWith(id)); MALIN.push([t, k, ROST_L[k]]); return t + ROST_L[k]; };
const hoppLjud = (H, vem, vol = 0.7) => landar(H).forEach(([a, b, h], i) => { if (h.tyst) return; if (vem === 'r') { lj(a, `dino-hopp-${i % 3 + 1}`, vol); lj(b, `dino-landa-${i % 3 + 1}`, vol * 1.1); } else { lj(a, `hopp-mjuk-${i % 6 + 1}`, vol * 0.8); lj(b, `landa-mjuk-${i % 8 + 1}`, vol); } });
const SC = []; let T = 0; const scenen = (o) => { SC.push(o); return o; };   // o: { a, b, kam, r: H, l: H, er(t), el(t), br, bl, ur(t), ul(t) }
const KAMMAL = () => kam.position.clone().add(new THREE.Vector3(0, -1.2, 0)), kamPos = () => kam.position.clone();
const OGA = (dx = -0.45) => ({ r: () => OG.r.clone().add(new THREE.Vector3(dx, -0.05, 0.1)), l: () => OG.l.clone().add(new THREE.Vector3(dx, -0.05, 0.1)) }), OG = { r: V3(0, 0, 0), l: V3(0, 0, 0) };
const PÅ = OGA(), P = (x, y, z) => () => V3(x, y, z);
// kameror: [plats, mål]; ogon(z, bred, y): i ögonhöjd från sidan; sida(z, k): snett ner i gropen, ca 30°
const ogon = (z, bred, y = 0.62, dz = 0.2) => { const d = new THREE.Vector3(-1, KAM_Y, dz).normalize(), m = V3(0, y, z); return [m.clone().addScaledVector(d, bred / (2 * Math.tan(15 * RG))), m]; };
const sida = (z = 1.0, k = 1, grad = 30, y = -0.05) => { const l = 6.3 * k, m = V3(0, y, z); return [m.clone().add(new THREE.Vector3(-l * Math.cos(grad * RG), l * Math.sin(grad * RG), 0.12 * l)), m]; };
const langs = (k = 1) => [V3(-1.6 * k, 1.8 * k, EH + 1.0 * k), V3(0, -0.3, -0.25)];
const std = z => [{ z }];

// ================= Akt 1 =================
const INTRO = 4.2, BOTTEN = -D_;
let TROLLBANOR = [];
const TB_ = (P_, F_, o) => { const f = bana(P_.map(p => V3(...p)), F_, o); TROLLBANOR.push(f); return f; };

// 1. Rosa dinon springer in efter trollsländan och hoppar efter den
{ const a = 0, z0 = EV - 6.9, z1 = EV - 3.1, S0 = 3.3, S1 = 5.7, sp = t => z0 + (z1 - z0) * (u => u < 0.75 ? u * 1.143 : 0.857 + (1 - (1 - (u - 0.75) / 0.25) ** 2) * 0.143)(Math.min(1, Math.max(0, (t - S0) / (S1 - S0))));
  const H = [{ z: z1 }, { t: 6.9, T: 0.46, z: z1 + 0.25, bage: 0.3 }, { t: 7.75, T: 0.5, z: z1 + 0.5, bage: 0.38 }], b = 10.0;
  const fl = TB_([[-0.1, 1.95, z0 + 0.6], [-0.15, 1.8, z1 + 1.55], [-0.2, 2.15, z1 + 1.5], [-0.15, 1.75, z1 + 1.95], [-0.2, 2.2, z1 + 5.5]], [[S0 - 0.3, S1 - 0.1], [6.7, 7.1], [7.6, 8.0], [9.2, 10.4]], { blick: [null, { x: -0.6, z: -1 }, { x: -0.6, z: -1 }, { x: -0.6, z: -1 }] });
  const vS = t => (sp(t + 0.02) - sp(t - 0.02)) / 0.04;
  scenen({ a, b, kam: [[a, ogon(z1 + 0.65, 3.3, 0.95)]], r: t => t < S1 + 0.1 ? { ...lage(std(sp(t)), t) } : lage(H, t), er: t => t < S1 + 0.1 ? { spring: (sp(t) - z0) / 0.54, sv: Math.min(1, vS(t) / 0.9), nick: -14 } : { nick: -14 - 8 * R(t, 6.2, 6.6), vift: 0.8 * R(t, 6, 6.5) },
    br: [[-9, t => fl(t)?.p, 0.55]], ur: t => { UT.glad = 0.45; UT.oppen = 0.45 * Math.max(puls(t, 6.9, 0.5), puls(t, 7.75, 0.55)); }, tr: fl, stomm: [S0, S1, t => (sp(t) - z0) / 0.54] });
  hoppLjud(H, 'r', 0.6); lj(S0, 'trollslanda-surr-1', 0.35, { langd: 6.5, loop: true, fadeIn: 0.4, fade: 0.8 }); lj(8.35, 'dinon-glad-1', 0.7);
  sag(S1 + 0.35, 'a01'); T = b; }

// 2. Gropen syns i gräset, hon tittar bara uppåt
let FALLT;
{ const a = T, z0 = EV - 2.7, z1 = EV - 0.42, S0 = a + 0.35, S1 = a + 2.6, sp = t => z0 + (z1 - z0) * mjukk((t - S0) / (S1 - S0) * 0.85 + 0.0) / mjukk(0.85) * 1, lz = t => t > S1 ? z1 : sp(t), b = a + 3.7;
  const fl = TB_([[-0.1, 1.9, z0 + 1.4], [-0.1, 1.95, z1 + 1.5], [-0.1, 1.8, z1 + 1.6], [-0.4, 4.2, z1 + 6]], [[a - 0.1, S1 - 0.2], [b + 0.1, b + 0.3], [b + 1.1, b + 2.6]], { blick: [null, { x: -0.7, z: -1 }, { x: -0.7, z: -1 }] });
  scenen({ a, b, kam: [[a, [V3(-6.9, 3.35, EV + 0.9), V3(0, 0.45, EV + 0.55)]]], r: t => lage(std(lz(t)), t), er: t => ({ spring: (lz(t) - z0) / 0.54, sv: Math.min(1, (lz(t + 0.02) - lz(t - 0.02)) / 0.04 / 0.8), nick: -16 }),
    br: [[-9, t => fl(t)?.p, 0.6]], ur: () => { UT.glad = 0.45; }, tr: fl, stomm: [S0, S1, t => (lz(t) - z0) / 0.54] });
  lj(a, 'trollslanda-surr-1', 0.3, { langd: 6, loop: true, fadeIn: 0.2, fade: 1.2 }); sag(a + 0.8, 'a02'); T = b; FALLT = fl;

// 3. Framfoten kliver i luften, hon tippar ner. Damm, och trollsländan flyger sin väg
  const c = b, d = c + 3.7, f0 = c + 1.15, f1 = c + 1.8, dz = EV + 1.45;
  scenen({ a: c, b: d, kam: [[c, ogon(EV + 0.55, 3.3, 0.85)]], tr: fl,
    r: t => { const k = lage(std(z1), t), s = Math.min(1, Math.max(0, (t - f0) / (f1 - f0))), l = 0.16 * R(t, c + 0.75, f0); if (t < f0) return { ...k, z: z1 + l };
      return { ...k, z: z1 + 0.16 + (dz - z1 - 0.16) * (1 - (1 - s) ** 1.5), y: -1.25 * Math.max(0, (s - 0.3) / 0.7) ** 2 + 0.14 * Math.sin(PI * Math.min(1, s / 0.5)), mark: null, luft: 0.6 * Math.sin(PI * Math.min(1, s * 1.1)) }; },
    er: t => { const s = Math.min(1, Math.max(0, (t - f0) / (f1 - f0))); return { fot: pl(t, c + 0.25, f0 + 0.4, 0.3) * 0.9, tip: 0.3 * R(t, c + 0.7, f0) + 0.55 * R(s, 0, 0.7), nick: -14 * (1 - R(t, c + 0.6, c + 0.8)), svUpp: -0.35 * R(t, c + 0.7, f0), ner: t > f1 ? 0.6 : 0, vift: 0 }; },
    br: [[-9, t => fl(t)?.p, 0.6], [c + 0.55, t => V3(-0.5, 0, EV + 0.7), 0.6]], ur: t => { UT.glad = t < c + 0.5 ? 0.45 : 0; UT.forv = R(t, c + 0.55, c + 0.7); }, damm: [[f1 - 0.03, EV + 1.4, 0, 1.1, 14], [c + 0.95, EV, 0, 0.4, 5]] });
  lj(c + 0.6, 'dinon-oj-1', 0.8); lj(f0, 'swoosh-1', 0.5); lj(f1 - 0.03, 'duns-1', 1.1); lj(f1, 'prassel-gras-1', 0.4, { langd: 0.8, fade: 0.4 }); sag(f1 + 0.75, 'a03'); T = d; }

// 4. Huvudet kommer upp över kanten, häpet. Hon skakar av sig jorden, svarar och nickar
const RZ0 = -0.45;   // där hon står på botten
{ const a = T, upp = a + 0.5, sk = a + 1.7, m1 = sag(a + 2.8, 'a04'), sv = m1 + 0.35, m2 = sag(sv + 1.6, 'a05'), b = m2 + 0.45;
  scenen({ a, b, kam: [[a, ogon(RZ0 + 0.55, 1.9, 0.42)]], r: t => lage([{ z: RZ0, y: BOTTEN }], t), er: t => ({ ner: 0.75 * (1 - R(t, upp, upp + 0.75)) - 0.04 * puls(t, upp + 0.6, 0.4), sned: 16 * pl(t, sk, sk + 0.8, 0.15) * Math.sin(2 * PI * 3.2 * (t - sk)), nick: 14 * (puls(t, sv + 0.1, 0.38) + puls(t, sv + 0.55, 0.38)) - 8, vand: 30, vift: 0.5 * R(t, sv, sv + 0.4) }),
    br: [[-9, P(-0.6, 0.35, 2.4), 0.35], [m1 - 1.6, KAMMAL, 0.45], [m2 - 0.6, P(-0.8, 0.5, 3), 0.3]], ur: t => { UT.forv = 0.85 * pl(t, a, sk, 0.12); UT.glad = 0.45 * R(t, sv, sv + 0.3); UT.oppen = 0.5 * puls(t, sv + 0.05, 0.9); }, blinkR: [sk + 0.4, m1 + 0.1, m2 - 0.9], jord: [[sk + 0.05], [sk + 0.35]] });
  lj(upp + 0.25, 'dinon-oj-1', 0.7); lj(sk, 'prassel-gras-2', 0.5, { langd: 0.8, fade: 0.3 }); lj(sv, 'dinon-glad-2', 0.75); T = b; }

// 5. Hon tittar upp mot kanten, åt båda håll
{ const a = T, m = sag(a + 1.6, 'a06'), b = m + 1.4;
  scenen({ a, b, kam: [[a, langs(1)]], r: t => lage([{ z: RZ0, y: BOTTEN }], t), er: t => ({ nick: -10, fot: 0.35 * puls(t, a + 0.95, 0.4) }), br: [[-9, P(0.9, 0.5, 1.6), 0.7], [a + 1.0, P(-1.2, 0.3, 1.3), 0.7], [a + 2.3, P(0.2, 0.6, 2.4), 0.75]],
    ur: t => { UT.forv = 0.3; }, blinkR: [a + 1.05, a + 2.4, m + 0.5] });
  lj(m + 0.25, 'dinon-undrar-1', 0.75); T = b; }

// 6. Försök 1: sats och hopp. Huvud och axlar över kanten, sedan ner igen, två gånger
{ const a = T, h1 = a + 1.0, h2 = a + 2.9, H = [{ z: RZ0, y: BOTTEN }, { t: h1, T: 0.58, z: RZ0 + 0.2, y: BOTTEN, bage: 0.42, sats: 0.75 }, { t: h2, T: 0.58, z: RZ0 + 0.35, y: BOTTEN, bage: 0.45, sats: 0.6 }], m = sag(h1 + 1.25, 'a07'), b = m + 0.4;
  scenen({ a, b, kam: [[a, sida(0.35, 0.92, 31, 0.0)]], r: H, er: t => ({ nick: -8 }), br: [[-9, P(-0.2, 0.75, 2.2), 0.6]], ur: t => { UT.oppen = 0.35 * Math.max(puls(t, h1, 0.6), puls(t, h2, 0.6)); UT.full = 0.4 * Math.max(pl(t, h1 - 0.7, h1, 0.2), pl(t, h2 - 0.6, h2, 0.2)); UT.ledsen = 0.35 * R(t, h2 + 1.0, h2 + 1.4); }, blinkR: [h1 + 1.1], damm: [[h1 + 0.6, RZ0 + 0.2, BOTTEN, 0.4, 5], [h2 + 0.6, RZ0 + 0.35, BOTTEN, 0.4, 5]] });
  hoppLjud(H, 'r', 0.8); T = b; }

// 7. Större sats, högre hopp, ner på rumpan
{ const a = T, h = a + 1.35, l = h + 0.7, z = RZ0 + 0.35, H = [{ z, y: BOTTEN }, { t: h, T: 0.7, z: z - 0.15, y: BOTTEN, bage: 0.78, sats: 1.05, tyst: 1 }], m = sag(l + 1.35, 'a08'), b = m + 0.6;
  scenen({ a, b, kam: [[a, ogon(z + 0.35, 2.7, 0.75)]], r: H, er: t => ({ tip: -0.62 * R(t, h + 0.42, l + 0.05) - 0.06 * Math.sin(2 * PI * 1.5 * (t - l)) * Math.exp(-4 * Math.max(0, t - l)) * (t > l ? 1 : 0), ner: 0.12 * R(t, l - 0.1, l + 0.1), nick: -6 + 18 * R(t, l, l + 0.3), vand: 28, vift: 0 }),
    br: [[-9, P(-0.2, 0.9, 2.3), 0.55], [l + 0.3, KAMMAL, 0.45]], ur: t => { UT.full = 0.5 * pl(t, h - 1.0, h, 0.2); UT.forv = 0.9 * pl(t, h + 0.4, l + 0.75, 0.12); UT.leende = R(t, l + 0.9, l + 1.3); UT.glad = 0.45 * R(t, l + 0.9, l + 1.3); }, blinkR: [l + 0.85], damm: [[l, z - 0.1, 0, 1.0, 14]] });
  lj(h, 'dino-hopp-2', 0.8); lj(l, 'duns-1', 1.1); lj(l + 0.28, 'dinon-fniss-1', 0.65); T = b; }

// 8. Hon sträcker halsen och ropar. Tyst en stund, sedan ett pip långt bort
let ZR;
{ const a = T, z = RZ0 + 0.2, ro = a + 0.75, m = sag(ro + 1.5, 'a09'), ro2 = m + 0.2, pip = ro2 + 1.75, m2 = sag(pip + 1.2, 'a10'), b = m2 + 0.35; ZR = z;
  const rop = t => pl(t, ro - 0.1, ro + 0.9, 0.15) + pl(t, ro2 - 0.1, ro2 + 0.85, 0.15);
  scenen({ a, b, kam: [[a, ogon(z + 0.6, 2.0, 0.6)]], r: t => lage([{ z, y: BOTTEN }], t), er: t => ({ nick: -30 * rop(t) - 4, ner: -0.05 * rop(t), vand: 14, vift: 0.7 * R(t, pip + 0.3, pip + 0.7), sned: 9 * pl(t, ro2 + 1.1, pip + 0.25, 0.25) }), br: [[-9, P(-0.6, 1.1, 5), 0.35], [ro2 + 1.05, KAMMAL, 0.25], [pip + 0.15, P(-0.2, 0.7, 6), 0.75]],
    ur: t => { UT.oppen = 0.95 * rop(t); UT.forv = 0.45 * R(t, pip + 0.1, pip + 0.3); UT.leende = R(t, pip + 0.9, pip + 1.3); }, blinkR: [m - 0.4, pip + 0.75] });
  lj(ro, 'dinon-rop-1', 1.0); lj(ro + 0.42, 'dinon-rop-1', 0.12); lj(ro2, 'dinon-rop-2', 1.0); lj(ro2 + 0.42, 'dinon-rop-2', 0.12); lj(pip, 'pip-dino-2', 0.3); T = b; }

// 9. Lilla dinon skuttar in, ser ett rosa huvud i gräset, hoppar till och kikar ner
const LZK = EH + 0.72;   // där hon står vid kanten
{ const a = T, H = [{ z: LZK + 5.6, rot: PI }], n = 5; for (let i = 0; i < n; i++) H.push({ t: a + 0.15 + 0.5 * i, T: 0.36, z: LZK + 5.6 - (i + 1) * 0.94, rot: PI, bage: 0.16, sats: 0.13, vikt: 0.6 });
  const s = a + 3.55; H.push({ t: s, T: 0.38, z: LZK + 1.25, rot: PI, bage: 0.24, sats: 0.12, vikt: 0.8 }, { t: s + 1.35, T: 0.36, z: LZK + 0.55, rot: PI, bage: 0.12, sats: 0.25, vikt: 0.5 }, { t: s + 1.95, T: 0.32, z: LZK, rot: PI, bage: 0.1, sats: 0.2, vikt: 0.5 }); sag(a + 1.3, 'a11'); const b = s + 3.5, ki = s + 2.4;
  scenen({ a, b, kam: [[a, ogon(1.75, 3.5, 0.85)], [ki + 0.05, ogon(EH - 0.1, 2.1, 0.7)]], r: t => lage([{ z: ZR + 0.4, y: BOTTEN }], t), l: H, er: t => ({ vift: 0.8, nick: -6, vand: 10 }), el: t => ({ nick: 30 * R(t, ki, ki + 0.5), vift: 0.6 * R(t, a, a + 0.2), tip: 0.1 * R(t, ki, ki + 0.5), vand: 0 }),
    br: [[-9, PÅ.l, 0.75]], bl: [[-9, P(-0.4, 1.0, -3), 0.3], [s - 0.2, PÅ.r, 0.75]], ur: t => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.75 * pl(t, s - 0.05, s + 0.8, 0.12); }, blinkL: [s + 0.95, ki + 0.6], blinkR: [a + 2.2, s + 1.4] });
  hoppLjud(H, 'l', 0.7); lj(a + 0.1, 'pip-dino-1', 0.55); lj(s + 0.02, 'lilla-oj-1', 0.8); lj(ki + 0.45, 'lilla-undrar-1', 0.7); T = b; }

// 10. De ser på varandra. Malin frågar lilla dinon, som piper och nickar
const RZ1 = 0.05;
{ const a = T, m = sag(a + 0.7, 'a12'), kl = m - 1.75, b = m + 1.7;
  scenen({ a, b, kam: [[a, sida(1.15, 1.02, 30, 0.2)], [kl, ogon(LZK - 0.55, 1.5, 1.0, 0.1)]], r: t => lage([{ z: RZ1, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er: () => ({ vand: 16, nick: -6 }), el: t => ({ nick: 16 * (puls(t, m + 0.35, 0.38) + puls(t, m + 0.8, 0.38)), vift: 0.8 * R(t, m + 0.2, m + 0.5) }),
    br: [[-9, PÅ.l, 0.8]], bl: [[-9, PÅ.r, 0.75], [kl - 0.4, KAMMAL, 0.35], [m + 1.2, PÅ.r, 0.5]], ur: () => { UT.ledsen = 0.2; }, ul: t => { UTL.leende = 1; UTL.glad = t > m + 0.3 && t < m + 1.3 ? 1 : 0; UTL.oppen = 0.5 * puls(t, m + 0.25, 0.5); }, blinkL: [a + 1.4, kl + 0.7], blinkR: [a + 0.9] });
  lj(m + 0.25, 'pip-dino-3', 0.75); T = b; }

// 11. Nos mot nos, båda fnissar. 12. Längre når de inte
const NOS_R = 1.01;   // rosa dinons plats så att nosarna precis möts (justeras i nosKoll)
{ const a = T, mo = a + 1.25, m = sag(mo + 1.5, 'a13'), c = m + 0.5, dra = c + 0.4, slapp = dra + 1.15, m2 = sag(slapp + 0.35, 'a14'), b = m2 + 0.4;
  const na = t => R(t, a + 0.35, mo) * (1 - 0.5 * pl(t, mo + 0.35, mo + 1.3, 0.25)), na2 = t => 0.75 + 0.25 * pl(t, dra, slapp, 0.3) - 0.75 * R(t, slapp + 0.1, slapp + 0.7);
  const er = t => { const w = t < c ? na(t) : na2(t); return { nick: -34 * w, ner: -0.1 * w, tip: -0.12 * w, vand: 6, vift: 0.8 * pl(t, mo, c, 0.2) }; }, el = t => { const w = t < c ? na(t) : na2(t); return { nick: 46 * w, tip: 0.24 * w, huk: 0.4 * w, fram: 0.1 * w, vift: 0.8 * pl(t, mo, c, 0.2) }; };
  scenen({ a, b, kam: [[a, ogon(1.45, 1.75, 0.55)], [c, sida(1.2, 1.0, 30, 0.2)]], r: t => lage([{ z: NOS_R, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er, el, br: [[-9, PÅ.l, 0.5]], bl: [[-9, PÅ.r, 0.4]],
    ur: t => { UT.glad = t > mo - 0.05 && t < c ? 1 : 0; UT.leende = t < c ? 1 : 0; UT.full = 0.5 * pl(t, dra, slapp, 0.2); UT.ledsen = 0.6 * R(t, slapp + 0.3, slapp + 0.7); }, ul: t => { UTL.glad = t > mo - 0.05 && t < c ? 1 : 0; UTL.leende = t < c ? 1 : 0; UTL.full = 0.5 * pl(t, dra, slapp, 0.2); UTL.bryn = R(t, slapp + 0.3, slapp + 0.7); } });
  lj(mo, 'pop-4', 0.35); lj(mo + 0.25, 'dinon-fniss-2', 0.6); lj(mo + 0.55, 'lilla-fniss-1', 0.6); lj(dra + 0.1, 'dinon-pust-1', 0.6, { langd: 1.0, fade: 0.3 }); T = b; }

// 13. Närbild: rosa dinon sjunker ihop, blanka ögon. Lilla dinon hänger också med huvudet
{ const a = T, m = sag(a + 2.0, 'a15'), c = m + 0.5, b = c + 2.0;
  scenen({ a, b, kam: [[a, [V3(-1.9, 0.75, 2.35), V3(-0.02, 0.0, RZ1 + 0.6)]], [c, ogon(LZK - 0.5, 1.6, 0.95, 0.05)]], r: t => lage([{ z: RZ1, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er: t => ({ nick: -8 + 30 * R(t, a + 0.4, a + 1.5), huk: 0.5 * R(t, a + 0.4, a + 1.5), ner: 0.0, vand: 14 }), el: t => ({ nick: 26 * R(t, a + 0.8, c + 0.9), huk: 0.2 }),
    br: [[-9, PÅ.l, 0.5], [a + 0.5, P(-0.9, -0.7, 2.2), 0.45]], bl: [[-9, PÅ.r, 0.6]], ur: t => { UT.ledsen = R(t, a + 0.4, a + 1.0); VAT = R(t, a + 1.0, a + 1.8); }, ul: t => { UTL.ledsen = R(t, a + 0.5, a + 1.2); UTL.bryn = R(t, a + 0.5, a + 1.2); UTL.vata = 0.6 * R(t, c, c + 0.5); }, blinkR: [a + 1.6, m - 0.5], blinkL: [c + 1.0] });
  lj(a + 0.75, 'dinon-ledsen-1', 0.75); lj(c + 0.45, 'lilla-ledsen-1', 0.7); T = b; }

// 14. Lilla dinon ser en frukt, puttar den över kanten med nosen, rosa dinon fångar den i munnen. 15. Tuggar, glad, tittar upp igen
let FRUKT_;
{ const a = T, LZF = LZK + 0.75, fz = EH + 0.27, ser = a + 0.55, pu = a + 2.2, fa = pu + 0.95, RF = 0.35, m = sag(fa + 0.85, 'a16'), c = m + 0.3, sv = c + 3.0, m2 = sag(sv - 0.9, 'a17'), b = m2 + 0.7, men = m2 - 1.5; FRUKT_ = { a, fz, pu, fa };
  scenen({ a, b, kam: [[a, ogon(1.35, 2.6, 0.6)], [c, ogon(RF + 0.62, 1.45, 0.3, 0.45)]], r: t => lage([{ z: RF, y: BOTTEN }], t), l: t => lage([{ z: LZF, rot: PI }], t),
    er: t => ({ nick: t < fa ? 20 * (1 - R(t, pu - 0.6, pu)) - 16 * R(t, pu, fa) : -16 * (1 - R(t, fa, fa + 0.3)) + 4 * Math.max(0, Math.sin(2 * PI * 1.35 * (t - c))) * pl(t, c, sv - 0.6, 0.3), ner: -0.09 * pl(t, pu + 0.2, fa + 0.3, 0.3), vand: t > c ? 30 : 12, vift: R(t, fa, fa + 0.3) * (1 - R(t, men, men + 0.4)) }),
    el: t => { const w = R(t, ser + 0.55, pu - 0.35), p = R(t, pu - 0.12, pu + 0.06), ut = 1 - R(t, pu + 0.25, pu + 1.15); return { nick: (68 * w - 10 * p) * ut, tip: 0.34 * w * ut, huk: 0.55 * w * ut, fram: (0.02 * w + 0.16 * p) * ut, vift: 0.8 * R(t, ser + 0.1, ser + 0.4) }; },
    br: [[-9, P(-0.9, -0.7, 2.2), 0.4], [pu - 0.9, t => fruktP(Math.min(t, fa - 0.3)), 0.6], [fa + 0.3, PÅ.l, 0.5], [c, KAMMAL, 0.35], [men, P(-0.3, 0.8, 2.4), 0.7]], bl: [[-9, PÅ.r, 0.5], [ser - 0.1, P(-0.3, 0.1, EH + 0.27), 0.5], [pu + 0.35, PÅ.r, 0.65]],
    ur: t => { const tu = pl(t, c + 0.05, sv - 0.75, 0.15) * Math.max(0, Math.sin(2 * PI * 1.35 * (t - c))) ** 1.5; UT.ledsen = 1 - R(t, pu - 0.8, pu - 0.3); VAT = 0.8 * (1 - R(t, pu, fa)); UT.oppen = Math.max(0.9 * pl(t, fa - 0.4, fa + 0.08, 0.12), 0.45 * tu); window.BAR = t > fa && t < fa + 1.3 ? 1 : 0; UT.full = R(t, fa + 0.05, fa + 0.3) * (1 - R(t, sv - 0.7, sv - 0.3)); UT.glad = t > fa + 0.2 && t < men ? 1 : 0; UT.leende = UT.glad; },
    ul: t => { UTL.ledsen = UTL.bryn = 1 - R(t, ser, ser + 0.4); UTL.vata = 0.6 * (1 - R(t, ser, ser + 0.4)); UTL.oppen = 0.5 * pl(t, ser + 0.05, ser + 0.55, 0.12); UTL.glad = t > fa + 0.1 ? 1 : 0; UTL.leende = R(t, ser + 0.4, ser + 0.7); }, saft: [fa + 0.05, c + 0.3, c + 1.05], blinkR: [men + 0.35] });
  lj(ser, 'lilla-oj-1', 0.6); lj(pu, 'frukt-kast-1', 0.8); lj(fa, 'bett-saftigt-1', 0.9); lj(fa + 0.02, 'plopp-1', 0.4); lj(c + 0.05, 'mums-5', 0.8); lj(c + 1.1, 'mums-6', 0.8, { langd: 0.9, fade: 0.2 }); T = b; }

// ================= Akt 2 =================
// kritan ritar en stock i luften (LYFT m upp), den faller med en duns och lyser på sitt tal; lilla dinon puttar ner den
const LYFT = 1.22, STK = [], LSTA = i => LZ[i] + RAD[i] + 0.98;
function ritStock(i, a, rit) { const T_ = { in: [a, a + 0.55], rit: [a + 0.7, a + 0.7 + rit] }; T_.vanta = [T_.rit[1] + 0.15, T_.rit[1] + 0.7]; const f0 = T_.rit[1] + 0.35; T_.ut = [f0 + 0.35, f0 + 1.2];
  STK[i] = { T: T_, fyll: [f0, f0 + 0.55], fall: [f0 + 0.7, f0 + 1.13], duns: f0 + 1.13, putt: 1e9 }; lj(T_.rit[0], `krita-ritar-${i + 1}`, 1.2, { langd: rit + 0.3, loop: true, fade: 0.4 }); lj(f0, `tindra-${i + 1}`, 0.7); lj(STK[i].duns - 0.03, ['stam-duns-1', 'stam-duns-2', 'duns-2'][i], [0.9, 1.1, 1.2][i]); if (i === 2) lj(STK[i].duns - 0.03, 'stam-duns-2', 0.8); return STK[i]; }
const puttLjud = (i, p) => { const Q = RULL[i]; lj(p + 0.03, 'tra-knarr-1', 0.35, { langd: 0.5, fade: 0.2 }); lj(p + 0.05, 'rull-1', [0.5, 0.65, 0.85][i], { langd: Q.over + 0.35, fade: 0.25 }); lj(p + Q.duns - 0.03, ['stam-duns-1', 'stam-duns-2', 'stam-duns-2'][i], [1.0, 1.15, 1.2][i]); if (i) lj(p + Q.duns - 0.03, 'duns-1', [0, 0.6, 1.1][i]); lj(p + Q.duns + 0.05, 'rull-1', 0.35, { langd: Math.max(0.3, Q.T - Q.duns), fade: 0.3 }); };
const PEN = t => { let i = 2; while (i && !(STK[i] && t >= STK[i].T.in[0] - 0.5)) i--; return V3(-0.4, RAD[i] + LYFT * (1 - Math.min(1, Math.max(0, (t - STK[i].fall[0]) / 0.43)) ** 2), LZ[i]); };
const PUTTEL = (t, p, hojd) => { const w = R(t, p - 0.75, p - 0.3), f = R(t, p - 0.14, p + 0.08), ut = 1 - R(t, p + 0.35, p + 0.95), n = [66, 44, 18][hojd]; return { nick: n * w * ut, tip: [0.3, 0.2, 0.08][hojd] * w * ut, huk: (0.8 * w * (1 - f) + 0.2 * f) * ut, fram: (-0.1 * w + 0.36 * f) * ut }; };
const RSTA = [[RZ1 - 0.75, BOTTEN], [ZS[0] - 0.25, TOPP[0]], [ZS[1] - 0.12, TOPP[1]]];   // rosa dinons plats: botten (bakåt, så att stocken får plats), på den lilla, på den större

for (let i = 0; i < 3; i++) {
  // kritan ritar stocken
  const a = T, S = ritStock(i, a + 0.35, [3.0, 2.3, 3.0][i]), ll = LSTA(i), m0 = i ? null : sag(S.T.rit[0] + 0.35, 'b01'), ord = S.duns + 0.75, m1 = sag(ord, ['b02', 'b05', 'b07'][i]), [rz, ry] = RSTA[i]; S.ord = ord + [0.05, 0.55, 0.55][i]; let b = m1 + 0.5;
  const kz = [2.0, 2.05, 2.15][i], HL = [{ z: ll, rot: PI }, { t: S.duns + 0.03, T: 0.34, z: ll + 0.12, rot: PI, bage: 0.13, sats: 0.05, vikt: 0.6 }], HR = [{ z: rz, y: ry }].concat(i === 2 ? [{ t: S.duns + 0.06, T: 0.34, z: rz, y: ry, bage: 0.12, sats: 0.05, vikt: 0.5 }] : []);
  scenen({ a, b, kam: [[a, ogon(kz, 3.9, 1.12)]], r: HR, l: HL, er: t => ({ vand: 14, nick: -6, vift: 0.5 }), el: t => ({ nick: -6, vift: 0.6 * R(t, S.duns + 0.6, S.duns + 0.9) }), br: [[-9, i ? PÅ.l : PÅ.l, 0.5], [S.T.rit[0] - 0.2, PEN, 0.6], [S.duns + 1.2, PÅ.l, 0.6]], bl: [[-9, PÅ.r, 0.4], [S.T.in[0] + 0.2, PEN, 0.6], [S.duns + 0.4, P(-0.4, RAD[i], LZ[i]), 0.55]],
    ur: t => { UT.oppen = 0.5 * pl(t, S.duns, S.duns + 0.5, 0.1); UT.glad = i ? 0.45 : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.65 * pl(t, S.duns, S.duns + 0.6, 0.1); }, blinkL: [a + 1.6, S.fyll[0] + 0.1, S.duns + 1.0], blinkR: [a + 2.4], damm: [[S.duns, LZ[i], 0, [0.6, 0.85, 1.3][i], [8, 11, 16][i]]] });
  if (!i) lj(S.duns + 0.12, 'lilla-oj-1', 0.45); T = b;

  if (i === 0) {   // idén: stocken – gropen – stocken, huvudet upp, svansen viftar
    const a = T, id = a + 2.4, m = sag(id + 0.9, 'b03'), b = m + 0.4; scenen({ a, b, kam: [[a, ogon(LZ[0] + 0.55, 2.1, 0.8, 0.12)]], r: t => lage([{ z: rz, y: ry }], t), l: t => lage([{ z: ll + 0.12, rot: PI }], t), er: () => ({}), el: t => ({ nick: 10 * (1 - R(t, id - 0.1, id + 0.2)) - 12 * pl(t, id, id + 0.8, 0.2), vift: 1.1 * R(t, id, id + 0.3), huk: -0.0 }),
      br: [[-9, PÅ.l, 0.6]], bl: [[-9, P(-0.5, 0.17, LZ[0]), 0.7], [a + 0.75, P(-0.4, -0.4, 0.6), 0.7], [a + 1.5, P(-0.5, 0.17, LZ[0]), 0.7], [id, KAMMAL, 0.4]], ul: t => { UTL.oppen = 0.5 * pl(t, id, id + 0.5, 0.12); UTL.leende = R(t, id, id + 0.3); UTL.glad = t > id + 0.5 ? 1 : 0; }, blinkL: [a + 0.8, a + 1.55] });
    lj(id, 'lilla-glad-1', 0.8); T = b; }

  if (i === 2) {   // jättestocken rör sig inte
    const a = T, p = a + 1.1, m = sag(p + 3.0, 'b08'), b = m + 0.35, z = ll + 0.05; scenen({ a, b, kam: [[a, ogon(LZ[2] + 0.75, 2.5, 0.85, 0.14)]], r: t => lage([{ z: rz, y: ry }], t), l: t => lage([{ z, rot: PI }], t), er: () => ({}),
      el: t => { const w = R(t, p - 0.7, p - 0.25), f = R(t, p - 0.1, p + 0.1), ut = 1 - R(t, p + 1.5, p + 1.9), fl = pl(t, p + 1.8, m + 0.2, 0.3); return { nick: (20 * w) * ut + 14 * fl, tip: 0.1 * w * ut, huk: (0.7 * w * (1 - 0.6 * f)) * ut + 0.25 * fl * (1 + Math.sin(2 * PI * 1.3 * t)), fram: (-0.1 * w + 0.32 * f + 0.02 * f * Math.sin(2 * PI * 5 * t)) * ut }; },
      br: [[-9, PÅ.l, 0.6]], bl: [[-9, P(-0.4, 0.5, LZ[2]), 0.4], [p + 2.2, KAMMAL, 0.35]], ul: t => { UTL.full = 0.9 * pl(t, p - 0.2, p + 1.5, 0.15); UTL.knip = t > p && t < p + 1.4 ? 1 : 0; UTL.oppen = 0.45 * pl(t, p + 1.7, m, 0.2) * (0.6 + 0.4 * Math.sin(2 * PI * 1.3 * t)); UTL.bryn = R(t, p + 1.6, p + 1.9); }, vick: [p, p + 1.45], blinkL: [m - 0.7] });
    lj(p, 'tra-knarr-2', 0.7); lj(p + 0.55, 'tra-knarr-1', 0.5); lj(p + 1.65, 'pip-dino-trott-1', 0.8); T = b; }

  // putten: stocken rullar över kanten, dunsar i botten och rullar på plats. Malin är tyst
  { const a = T, z0 = ll + (i ? 0.12 : 0.12), fart = i === 2; let p, H, kam_, back = null;
    if (fart) { const zb = ll + 2.05; p = a + 3.75; H = [{ z: z0 - 0.2, rot: PI }, { t: a + 0.5, T: 0.34, z: z0 + 0.75, rot: PI, bage: 0.1, sats: 0.3, vikt: 0.4 }, { t: a + 1.15, T: 0.34, z: zb, rot: PI, bage: 0.1, sats: 0.25, vikt: 0.4 }, { t: a + 2.65, T: 0.36, z: zb - 0.95, rot: PI, bage: 0.18, sats: 0.95, vikt: 0.7 }, { t: a + 3.2, T: 0.38, z: ll + 0.08, rot: PI, bage: 0.16, sats: 0.16, vikt: 0.5 }]; hoppLjud(H, 'l', 0.8); }
    else { p = a + 1.05; H = [{ z: ll + [0.34, 0.25][i], rot: PI }]; }
    S.putt = p; const vila_ = p + RULL[i].T, ko = fart ? p + 0.42 : a, hoppA = vila_ + 0.9;
    kam_ = fart ? [[a, ogon(2.7, 3.5, 0.95)], [ko, sida(1.35, 0.95, 34, 0.0)]] : [[a, sida(1.35, 1.0, 33, 0.05)]];
    const HR = i ? [{ z: rz, y: ry }, { t: a + (fart ? 0.75 : 0.3), T: 0.36, z: ZS[0] - 0.85, y: BOTTEN, bage: 0.15, vikt: 0.5 }] : [{ z: rz, y: ry }];   // rosa dinon gör plats
    if (i) hoppLjud(HR, 'r', 0.5);
    let b = vila_ + (fart ? 0.9 : 0.75); if (fart) b = sag(p + RULL[i].duns + 0.95, 'b09') + 0.4;
    scenen({ a, b, kam: kam_, r: HR, l: H, er: t => ({ vand: 12, nick: -4 - 8 * pl(t, p + 0.2, p + RULL[i].duns + 0.3, 0.15), huk: 0.3 * pl(t, p + 0.2, p + RULL[i].duns + 0.4, 0.2) }), el: t => { const E = PUTTEL(t, p, i); if (fart) { const w = R(t, p - 0.2, p); return { nick: 22 * w * (1 - R(t, p + 0.4, p + 0.9)), fram: 0.32 * R(t, p - 0.1, p + 0.08) * (1 - R(t, p + 0.4, p + 0.9)), vift: 0.9 * R(t, p + 0.9, p + 1.3) }; } return { ...E, vift: 0.9 * R(t, p + 0.9, p + 1.3) }; },
      br: [[-9, t => stockP(i, t), 0.55], [vila_ + 0.4, PÅ.l, 0.6]], bl: [[-9, P(-0.4, RAD[i], LZ[i]), fart ? 0.4 : 0.3], [p + 0.3, t => stockP(i, t), 0.55]], ur: t => { UT.forv = 0.7 * pl(t, p + 0.25, p + RULL[i].duns + 0.45, 0.12); UT.glad = t > vila_ + 0.1 ? 1 : 0; UT.leende = UT.glad; }, ul: t => { UTL.full = 0.6 * pl(t, p - 0.7, p + 0.3, 0.15); UTL.oppen = 0.6 * pl(t, p + 0.45, vila_, 0.15); UTL.glad = t > vila_ + 0.15 ? 1 : 0; UTL.leende = 1; }, blinkR: [a + 0.6], damm: [[p + RULL[i].duns, ZS[i] + 0.1, BOTTEN, [0.6, 0.9, 1.3][i], [8, 12, 16][i]]] });
    puttLjud(i, p); if (fart) lj(vila_ + 0.05, 'lilla-glad-2', 0.0001); T = b; }

  if (i < 2) {   // rosa dinon hoppar upp på stocken: mer och mer av henne syns i ögonhöjd
    const a = T, h = a + 1.0, [nz, ny] = RSTA[i + 1], H = [i ? { z: ZS[0] - 0.85, y: BOTTEN } : { z: rz, y: ry }, { t: h, T: 0.5, z: nz, y: ny, bage: 0.26, sats: 0.75 }], m = sag(h + 1.35, ['b04', 'b06'][i]), b = m + 0.45, zl = z0 => z0;
    scenen({ a, b, kam: [[a, ogon(1.35, 3.0, 0.72)]], r: H, l: t => lage([{ z: LZK + 0.35, rot: PI }], t), er: t => ({ vand: 14, vift: R(t, h + 0.6, h + 0.9), nick: -4 - 6 * R(t, h + 0.6, h + 1) }), el: t => ({ vift: 0.8, nick: 8 }), br: [[-9, P(-0.6, 0.7, 6), 0.4], [h + 0.6, PÅ.l, 0.6], [m - 1.1, P(-0.3, 0.5, 2.4), i ? 0.3 : 0.6]], bl: [[-9, PÅ.r, 0.65]],
      ur: t => { UT.oppen = 0.4 * puls(t, h, 0.55); UT.full = 0.4 * pl(t, h - 0.7, h, 0.2); UT.glad = t > h + 0.5 && t < m - (i ? -9 : 1.0) ? 1 : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.glad = t > h + 0.55 ? 1 : 0; }, blinkL: [a + 0.5] });
    hoppLjud(H, 'r', 0.8); lj(h + 0.75, i ? 'dinon-glad-2' : 'dinon-glad-1', 0.6, { langd: 0.6, fade: 0.2 }); T = b; } }

// Rosa dinon hoppar upp på jättestocken och sedan ut i gräset
const RUT = EH + 0.95, LUT = RUT + 2.35;
{ const a = T, h1 = a + 1.35, h2 = h1 + 1.35, H = [{ z: RSTA[2][0], y: RSTA[2][1] }, { t: h1, T: 0.5, z: ZS[2] - 0.05, y: TOPP[2], bage: 0.24, sats: 0.75 }, { t: h2, T: 0.56, z: RUT, y: 0, bage: 0.42, sats: 0.6 }], m = sag(h2 + 1.55, 'b10'), b = m + 0.4;
  scenen({ a, b, kam: [[a, ogon(1.9, 3.4, 0.85)]], r: H, l: t => lage([{ z: LUT + 0.5, rot: PI }], t), er: t => ({ vand: 14, vift: R(t, h2 + 0.7, h2 + 1) }), el: t => ({ vift: 0.9 }), br: [[-9, P(-0.6, 0.9, 7), 0.45], [h2 + 0.6, PÅ.l, 0.55]], bl: [[-9, PÅ.r, 0.65]], ur: t => { UT.full = 0.4 * pl(t, h1 - 0.7, h1, 0.2) + 0.4 * pl(t, h2 - 0.55, h2, 0.2); UT.oppen = 0.4 * puls(t, h2, 0.6); UT.glad = t > h2 + 0.55 ? 1 : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.4 * puls(t, h2 + 0.1, 0.5); UTL.glad = t > h2 + 0.65 ? 1 : 0; }, damm: [[h2 + 0.56, RUT, 0, 0.7, 9]], blinkL: [a + 0.7], blinkR: [h1 + 0.75] });
  hoppLjud(H, 'r', 0.9); lj(h2 + 0.75, 'dinon-glad-1', 0.7, { langd: 0.75, fade: 0.2 }); T = b; }

// Nos mot nos, nu lätt. Glada skutt. Båda ser upp mot kritan
const NOS_G = 2.1;   // avståndet mellan dem när nosarna möts på marken
let KRITA2;
{ const a = T, mo = a + 1.0, m = sag(mo + 1.45, 'b11'), sk = m + 0.15, kr = sk + 0.9, m2 = sag(kr + 1.1, 'b12'), b = m2 + 0.5, rz = RUT, lz = RUT + NOS_G, w = t => R(t, a + 0.3, mo) * (1 - R(t, mo + 0.9, mo + 1.4)); KRITA2 = [kr - 0.2, b, kr + 0.4];
  const HR = [{ z: rz }, { t: sk, T: 0.42, z: rz, bage: 0.24, sats: 0.3, vikt: 0.7 }], HL = [{ z: lz, rot: PI }, { t: sk + 0.18, T: 0.38, z: lz, rot: PI, bage: 0.2, sats: 0.3, vikt: 0.7 }, { t: sk + 0.8, T: 0.36, z: lz, rot: PI, bage: 0.16, sats: 0.25, vikt: 0.6 }];
  scenen({ a, b, kam: [[a, ogon(rz + NOS_G / 2, 2.1, 0.95, 0.12)], [sk - 0.1, ogon(rz + NOS_G / 2, 3.3, 1.15, 0.2)]], r: HR, l: HL, er: t => ({ nick: -2 + 4 * w(t), tip: 0.05 * w(t), vand: 10, vift: 0.9 }), el: t => ({ nick: 2 * w(t), fram: 0.12 * w(t), tip: 0.03 * w(t), vift: 0.9 }), br: [[-9, PÅ.l, 0.4], [kr, P(-1.2, 2.5, rz + 1.6), 0.55]], bl: [[-9, PÅ.r, 0.4], [kr, P(-1.2, 2.5, rz + 1.3), 0.6]],
    ur: t => { UT.glad = t > mo - 0.05 && t < kr ? 1 : 0.45; UT.leende = 1; }, ul: t => { UTL.glad = t > mo - 0.05 && t < kr ? 1 : 0; UTL.leende = 1; }, blinkL: [kr + 0.9], blinkR: [kr + 1.2] });
  hoppLjud(HR, 'r', 0.7); hoppLjud(HL, 'l', 0.7); lj(mo, 'pop-4', 0.35); lj(mo + 0.2, 'dinon-fniss-1', 0.55); lj(mo + 0.45, 'lilla-fniss-1', 0.55); lj(kr - 0.1, 'swoosh-2', 0.3); lj(kr + 0.45, 'tindra-1', 0.4); T = b; }

// ================= Akt 3 =================
// Lilla dinon kikar ner i gropen. Rosa dinon står bredvid, på andra sidan gropen, med ansiktet mot oss
const RSID = { z: EH + 0.15, x: 1.75, rot: -1.95 };
{ const a = T, m = sag(a + 1.0, 'c01'), b = m + 1.6; scenen({ a, b, kam: [[a, sida(1.35, 1.05, 32, 0.15)]], r: t => lage([RSID], t), l: t => lage([{ z: LZK, rot: PI }], t), er: () => ({ vand: 38 }), el: t => ({ nick: 34 * pl(t, a + 0.2, m + 0.2, 0.5) - 6 * R(t, m + 0.2, m + 0.5), tip: 0.12 * pl(t, a + 0.2, m + 0.2, 0.5), vift: 1.2 }), br: [[-9, PÅ.l, 0.55]], bl: [[-9, P(-0.4, -0.5, 0.9), 0.5], [m + 0.2, PÅ.r, 0.35]],
    ur: () => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.5 * puls(t, m + 0.35, 0.5); UTL.glad = t > m + 0.4 ? 1 : 0; }, blinkL: [a + 1.4], blinkR: [a + 0.8, m] });
  lj(m + 0.35, 'pip-dino-3', 0.8); T = b; }

// Tre hopp ner på stockarna, borta. Bara svansspetsen syns. Tittut!
{ const a = T, h = a + 0.9, H = [{ z: LZK, rot: PI }, { t: h, T: 0.46, z: ZS[2] + 0.02, y: TOPP[2], rot: PI, bage: 0.24, sats: 0.7 }, { t: h + 0.95, T: 0.42, z: ZS[1], y: TOPP[1], rot: PI, bage: 0.18, sats: 0.35 }, { t: h + 1.85, T: 0.44, z: ZS[0] - 0.85, y: BOTTEN, rot: PI, bage: 0.16, sats: 0.35 }], c = h + 2.75, m = sag(c + 1.0, 'c02'), upp = m + 0.75, m2 = sag(upp + 0.75, 'c03'), b = m2 + 1.25, zg = ZS[0] - 0.85;
  const HR = [RSID, { t: upp + 0.12, T: 0.4, ...RSID, bage: 0.2, sats: 0.06, vikt: 0.7 }], gomd = t => t > c && t < upp ? 1 : 0;
  scenen({ a, b, kam: [[a, sida(1.0, 1.0, 34, 0.0)], [c, ogon(0.35, 2.7, 0.85)]], r: HR, l: t => { const k = lage(H, t); return t < c ? k : { ...lage([{ z: zg, y: BOTTEN, rot: t < upp - 0.3 ? PI : -0.55 }], t) }; }, er: t => ({ vand: 38, vift: 0.6 * R(t, upp + 0.6, upp + 0.9), nick: 12 * pl(t, c + 0.2, upp, 0.3) }),
    el: t => t < c ? { vift: 0.4 } : t < upp - 0.3 ? { ner: 0.32, tip: 0.5, nick: 45, svUpp: -0.5, vift: 1.0 } : { ner: 0.95 * (1 - R(t, upp, upp + 0.28)) - 0.1 * puls(t, upp + 0.2, 0.35), vift: 1, vand: -20, nick: -4 }, br: [[-9, PÅ.l, 0.5], [c, P(0, -0.4, zg), 0.55], [upp + 0.2, PÅ.l, 0.5]], bl: [[-9, P(-0.3, -0.8, -0.4), 0.35], [c, KAMMAL, 0], [upp, KAMMAL, 0.6]],
    ur: t => { UT.leende = 1; UT.forv = Math.max(0.4 * pl(t, c + 0.2, upp, 0.3), 0.9 * pl(t, upp + 0.1, upp + 0.75, 0.1)); UT.glad = t > upp + 0.8 ? 1 : 0; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.7 * pl(t, upp + 0.05, upp + 0.7, 0.12); UTL.glad = t > upp + 0.7 ? 1 : 0; }, blinkR: [c + 0.8] });
  hoppLjud(H, 'l', 0.85); lj(upp + 0.02, 'pip-dino-1', 0.9); lj(upp + 0.15, 'dino-hopp-1', 0.5); lj(m2 + 0.1, 'dinon-fniss-2', 0.7); lj(m2 + 0.35, 'lilla-fniss-1', 0.65); T = b; }

// Upp igen, tre hopp, helt själv
{ const a = T, h = a + 1.0, H = [{ z: ZS[0] - 0.85, y: BOTTEN }, { t: h, T: 0.46, z: ZS[1] - 0.05, y: TOPP[1], bage: 0.24, sats: 0.7 }, { t: h + 1.0, T: 0.44, z: ZS[2] - 0.05, y: TOPP[2], bage: 0.22, sats: 0.45 }, { t: h + 2.0, T: 0.5, z: LZK + 0.35, y: 0, bage: 0.3, sats: 0.45 }], sk = h + 4.2, m = sag(h + 3.05, 'c04'), b = m + 0.45; H.push({ t: sk, T: 0.4, z: LZK + 0.35, bage: 0.18, sats: 0.3, vikt: 0.6 });
  scenen({ a, b, kam: [[a, sida(1.25, 1.02, 34, 0.1)], [h + 2.85, ogon(LZK + 0.75, 2.2, 0.85, -0.55)]], r: t => lage([RSID], t), l: H, er: () => ({ vand: 38, vift: 0.5 }), el: t => ({ vift: 0.5 + 0.7 * R(t, h + 2.6, h + 2.9), nick: -6 }), br: [[-9, PÅ.l, 0.55]], bl: [[-9, P(-0.4, 0.9, 3), 0.3], [h + 2.7, KAMMAL, 0.5]], ur: () => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.glad = t > h + 2.55 && t < m - 1.6 || t > m - 0.4 ? 1 : 0; UTL.full = 0.4 * pl(t, h - 0.6, h, 0.2); }, blinkL: [h + 0.7, m - 1.2], blinkR: [h + 1.6] });
  hoppLjud(H, 'l', 0.85); lj(h + 2.75, 'dinon-glad-2', 0.0001); T = b; }

// Trollsländan kommer tillbaka. Den här gången stannar rosa dinon vid kanten och tittar ner
const LSID = { z: EH + 1.55, x: 1.7, rot: -1.95 };
{ const a = T, z0 = EH + 3.7, z1 = EH + 0.62, S0 = a + 0.3, S1 = a + 2.7, lz = t => z0 + (z1 - z0) * mjukk((t - S0) / (S1 - S0)), ner = S1 + 0.25, upp = ner + 1.5, la = upp + 1.3, m = sag(la + 0.8, 'c05'), b = m + 0.7;
  const fl = TB_([[-0.1, 1.9, z0 - 1.2], [-0.1, 1.85, z1 - 1.5], [-0.15, 1.9, z1 - 1.4], [0, 1, 0], [-0.3, 3.5, 5]], [[a - 0.1, S1 - 0.1], [upp - 0.3, upp], [upp + 0.25, la], [b + 5, b + 6]], { sitt: [3], blick: [null, { x: -0.6, z: 1 }, { x: -0.6, z: 1 }, { x: -1, z: -0.3 }] });
  scenen({ a, b, kam: [[a, ogon(EH + 1.25, 3.5, 0.95)], [upp + 0.05, ogon(z1 - 0.7, 1.75, 1.15, -0.35)]], r: t => ({ ...lage([{ z: lz(t), rot: PI }], t) }), l: t => lage([LSID], t), er: t => ({ spring: (z0 - lz(t)) / 0.54, sv: Math.min(1, Math.abs(lz(t + 0.02) - lz(t - 0.02)) / 0.04 / 0.8), nick: -14 * (1 - R(t, ner, ner + 0.4)) + 10 * pl(t, ner, upp, 0.4), vand: 12, vift: R(t, la + 0.2, la + 0.5) }), el: t => ({ vand: -30, vift: 0.4, nick: 0 }),
    br: [[-9, t => fl(t)?.p, 0.55], [ner, P(-0.4, -0.7, 0.8), 0.65], [upp - 0.1, t => fl(Math.min(t, la - 0.5))?.p, 0.35], [la, KAMMAL, 0.25]], bl: [[-9, PÅ.r, 0.5]], ur: t => { UT.glad = t < ner ? 0.45 : 0; UT.forv = 0.7 * pl(t, ner, ner + 1.0, 0.15); UT.leende = R(t, ner + 1, ner + 1.4); if (t > la + 0.35) UT.glad = 1; }, ul: t => { UTL.oppen = 0.6 * pl(t, S1 - 0.55, S1 + 0.1, 0.12); UTL.leende = 1; UTL.glad = t > ner + 1 ? 1 : 0; }, blinkR: [upp + 0.4, la + 0.1], blinkL: [a + 1.2], tr: fl, trNos: [upp + 0.25, la], stomm: [S0, S1, t => (z0 - lz(t)) / 0.54] });
  lj(a, 'trollslanda-surr-1', 0.3, { langd: la - a, loop: true, fadeIn: 0.4, fade: 0.3 }); lj(S1 - 0.6, 'pip-dino-3', 0.9); lj(la + 0.1, 'pop-1', 0.2); T = b; }

// Hej då: de vinkar med huvudet och svansen, kritringen, svart
let RING_T, HEJ;
{ const a = T, zc = EH + 2.6, m = sag(a + 1.0, 'c06'), b0 = m + 0.35; HEJ = a; RING_T = b0; T = b0 + 2.25 + 0.6; const v = t => Math.sin(2 * PI * 0.85 * (t - a - 0.4)) * R(t, a + 0.4, a + 0.8);
  scenen({ a, b: T, kam: [[a, ogon(zc, 2.9, 0.95, 0.12)]], r: t => lage([{ z: zc - 0.72, rot: -PI / 2 - 0.35 + 0.7, x: 0.2 }], t), l: t => lage([{ z: zc + 0.78, rot: -PI / 2 - 0.3, x: 0.1 }], t), er: t => ({ vand: 38, sned: 15 * v(t), vift: 1, nick: 0 }), el: t => ({ vift: 1.1 }), rullL: t => 0.24 * v(t + 0.25), br: [[-9, KAMMAL, 0.4]], bl: [[-9, KAMMAL, 0.4]], ur: t => { UT.glad = t > a + 0.5 ? 1 : 0.45; UT.leende = 1; }, ul: t => { UTL.glad = t > a + 0.6 ? 1 : 0; UTL.leende = 1; } });
  lj(a + 0.3, 'dinon-hej-1', 0.8); lj(m + 0.1, 'pip-dino-1', 0.6); }

// ================= Körningen =================
let VAT = 0;   // rosa dinons blanka ögon (0–1)
function fruktP(t) { const F = FRUKT_; if (!F || t < F.a || t > F.fa) return null; const z0 = F.fz, p0 = V3(-0.12, 0.1, z0); if (t < F.pu) return p0; const s = (t - F.pu) / (F.fa - F.pu), kant = 0.3;   // rullar till kanten, sedan i en båge till munnen
  const pK = V3(-0.12, 0.1, EH + 0.02); if (s < kant) return p0.lerp(pK, (s / kant) ** 1.4); const u = (s - kant) / (1 - kant), m = MUNR.clone(); const p = pK.lerp(m, u); p.y += 0.42 * 4 * u * (1 - u); return p; }
const MUNR = new THREE.Vector3();
function stockP(i, t) { const S = STK[i]; if (!S) return null; if (t >= S.putt) { const [z, y] = rullLage(i, t - S.putt); return V3(-0.4, y, z); } return V3(-0.4, RAD[i], LZ[i]); }
function stockar(t, vick) { STK.forEach((S, i) => { const M = STOCK[i]; M.grp.visible = t >= S.fyll[1]; if (!M.grp.visible) return; let z = LZ[i], y = RAD[i], rot = 0, d = 0;
  if (t < S.fall[1]) y += LYFT * (1 - Math.max(0, (t - S.fall[0]) / (S.fall[1] - S.fall[0])) ** 2); else if (t < S.putt) { const e = t - S.duns; y += 0.07 * RAD[i] / 0.3 * Math.abs(Math.sin(PI * e / 0.2)) * Math.exp(-7 * e) * (e < 0.6 ? 1 : 0); d = e < 0.5 ? 0.1 * Math.cos(2 * PI * 3 * e) * Math.exp(-8 * e) : 0; } else [z, y, rot] = rullLage(i, t - S.putt);
  if (i === 2 && vick && t > vick[0] && t < vick[1]) { rot = -0.05 * (1 - Math.cos(2 * PI * 2.2 * (t - vick[0]))) * R(vick[1] - t, 0, 0.3); z += rot * RAD[2]; }
  const l = R(t, S.ord - 0.05, S.ord + 0.13) * (1 - R(t, S.ord + 1.5, S.ord + 1.9)), k = 1 + 0.12 * Math.sin(PI * Math.min(1, Math.max(0, (t - S.ord) / 0.6))) ** 2;
  M.grp.position.set(0, y + RAD[i] * (k - 1), Z0 + z); M.grp.scale.set(k, k * (1 - d), k * (1 + 0.5 * d)); M.rull.rotation.x = rot; M.lys.visible = l > 0.01; M.lys.material.opacity = l; M.ma[0].color.set(['#96673f', '#8c5e3a', '#835736'][i]).multiplyScalar(1 + 0.22 * l); M.ma[1].color.setScalar(1 + 0.1 * l); }); }
// kritans teckning av stocken: ändträet mot oss, två årsringar och barkkanten
const VED = { stam: '#96673f', topp: '#e2bb80', ring: '#b98a52', bark: '#7b4f30' };
function ritaKrita(t) { let h = ''; STK.forEach((S, i) => { if (t < S.T.in[0] || t > S.T.ut[1]) return; const c3 = V3(-LB / 2, RAD[i] + LYFT, LZ[i]), [cx, cy] = tillBild(c3), rr = Math.abs(tillBild(c3.clone().add(new THREE.Vector3(0, RAD[i], 0)))[1] - cy);
  const cirk = (k, a0 = -0.6, ox = 0, oy = 0, varv = 1) => 'M' + Array.from({ length: 61 }, (_, j) => { const a = a0 + j / 60 * 2 * PI * varv; return `${(cx + ox * rr + k * rr * Math.cos(a)).toFixed(1)} ${(cy + oy * rr + k * rr * Math.sin(a)).toFixed(1)}`; }).join('L') + (varv === 1 ? 'Z' : '');
  const drag = [cirk(0.98), cirk(0.66, 0.4, 0.02, -0.02), cirk(0.3, 1.2, 0.03, -0.03)], k = ritfart((t - S.T.rit[0]) / (S.T.rit[1] - S.T.rit[0])), B = ritBana(drag, k, { t, farg: '#5a3823', attr: 'fill="none" stroke="#000" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"' }), f = (t - S.fyll[0]) / (S.fyll[1] - S.fyll[0]);
  if (f > 0 && f < 1) h += fyllMask('st' + i, cx, cy, rr * 1.05, f) + `<g clip-path="url(#st${i})"><circle cx="${cx}" cy="${cy}" r="${rr}" fill="${VED.bark}"/><circle cx="${cx}" cy="${cy}" r="${rr * 0.9}" fill="${VED.topp}"/>${[0.75, 0.55, 0.35, 0.16].map(q2 => `<circle cx="${cx + 0.03 * rr}" cy="${cy - 0.02 * rr}" r="${rr * q2}" fill="none" stroke="${VED.ring}" stroke-width="${rr * 0.04}"/>`).join('')}</g>`;
  if (k > 0 && f < 1) h += `<g opacity="${linjeOpacitet(Math.max(0, f)).toFixed(2)}">${B.html}</g>`;
  const kr = kritaFas(t, S.T, { start: B.start, spets: B.spets, slut: B.slut, vanta: [Math.max(120, cx - rr - 260), Math.max(150, cy - 60)], s: KRITAN.SKALA_SCEN }); if (kr) h += kritaBild(kr.x, kr.y, kr); });
  if (KRITA2 && t > KRITA2[0] && t < KRITA2[1]) { const [a, b, n] = KRITA2, i = mjukk((t - a) / 0.7), hopp = -26 * Math.abs(Math.sin(PI * (t - n) / 0.45)) * (t > n && t < n + 0.9 ? 1 : 0); h += kritaBild(2100 + (1130 - 2100) * i + 5 * Math.sin(1.2 * t), 60 + (250 - 60) * i + hopp + 4 * Math.sin(1.7 * t), { s: KRITAN.SKALA_SCEN, v: KRITAN.VINKEL_VANTAR + 7 * Math.sin(2 * PI * 0.9 * (t - n)) * pl(t, n, b, 0.4) }); }   // kritan hoppar till och svajar: varsågod
  return h; }
// rosa dinons blanka ögon: samma ljusa rand som lilla dinon får av UTL.vata
function blankaR(t) { if (VAT < 0.02 || UT.glad > 0.5 || blink > 0.5) return; for (const k of OGON) { const [p, n] = varld(k), y = yta(p, n, AV.b * S, AV.h * S), f = n.clone().normalize().dot(kam.position.clone().sub(p).normalize()); if (!y.synlig || f < 0.05) continue; const h = 1 - 0.3 * UT.ledsen, rv = Math.hypot(...y.v);
  ctx.save(); ellips(y, 0, -(1 - h), 1, h); ctx.clip(); ctx.globalAlpha = 0.75 * VAT * mjukk((f + 0.1) / 0.3); ctx.fillStyle = '#bfe3f6'; ctx.beginPath(); ctx.ellipse(y.c[0], y.c[1] + rv * (1.3 - 0.3 * VAT + 0.04 * Math.sin(9 * t)), rv * 1.1, rv * 0.5, 0, 0, 2 * PI); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = VAT * mjukk((f + 0.1) / 0.3); ctx.strokeStyle = '#a8325c'; ctx.lineWidth = Math.max(2, rv * 0.17); ctx.lineCap = 'round'; const s = proj(nosen())[0] > y.c[0] ? 1 : -1, by = y.c[1] - rv * 1.6; ctx.beginPath(); ctx.moveTo(y.c[0] - s * rv * 0.75, by + rv * 0.32); ctx.quadraticCurveTo(y.c[0], by, y.c[0] + s * rv * 0.6, by - rv * 0.3); ctx.stroke(); ctx.restore(); } }

for (const k of KORT.slice(1)) { k.visible = false; } (window.KORT_SKUGGOR ?? []).forEach((m, i) => { if (i < 3) m.visible = false; }); for (const F of window.FLER ?? []) F.m.visible = F.sk.visible = false;
const NER = [INTRO - 1.0, INTRO + 0.9], PMAX = 26 * RG, DRIFT = 8 * RG, scVid = t => SC.find(s => t >= s.a && t < s.b) ?? SC.at(-1), kamVid = (s, t) => s.kam.findLast(k => t >= k[0] - 1e-6)[1], TOM = {};
let AKT = null;   // scenen just nu, för mätningarna
function figurer(t) { const s = AKT = scVid(t), er = s.er?.(t) ?? TOM, el = s.el?.(t) ?? TOM, [kp, km] = kamVid(s, t);
  for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = 0; BLINK_L = 0; BARL = 0; VAT = 0; window.LILLA_T = t; Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: false, KLASE_SVEP_POS: -1 });
  kam.position.copy(kp); kam.lookAt(km); kam.updateMatrixWorld();
  const kr = typeof s.r === 'function' ? s.r(t) : lage(s.r, t); poseR(t, kr, er); s.ur?.(t); if (s.blinkR?.some(b => t > b && t < b + 0.13)) blink = 1;
  if (s.l) { poseL(t, typeof s.l === 'function' ? s.l(t) : lage(s.l, t), el); s.ul?.(t); if (s.blinkL?.some(b => t > b && t < b + 0.13)) BLINK_L = 1; LILLA.skugga.visible = LILLA.grp.position.y > -0.3 && (LILLA.grp.position.z - Z0 > EH + 0.45 || LILLA.grp.position.x > 1.2); }
  else LILLA.grp.visible = LILLA.skugga.visible = false;
  OG.r.copy(ogonMitt()); if (s.l) OG.l.copy(lillaOgon()); MUNR.copy(rosieMun());
  blick(t, s.br, sikta); if (s.l) { blick(t, s.bl, lillaSikta); if (s.rullL) rullaL(s.rullL(t)); }
  return s; }
let TP = null;
window.seek = async t => { const s = figurer(t); stockar(t, s.vick);
  const dx = Math.min(1, Math.max(0, t / NER[1])), pitch = t < NER[1] ? PMAX * (1 - mjukk((t - NER[0]) / (NER[1] - NER[0]))) + DRIFT * (1 - dx - dx * dx + dx ** 3) : 0;
  if (t < NER[1] && !TP) { kam.rotateX(PMAX); kam.updateMatrixWorld(); const d = new THREE.Vector3(); kam.getWorldDirection(d); TP = kam.position.clone().addScaledVector(d, 140); kam.rotateX(-PMAX); }
  const far = pitch ? 600 : 200; if (kam.far !== far) { kam.far = far; kam.updateProjectionMatrix(); } if (pitch) kam.rotateX(pitch); kam.clearViewOffset(); kam.updateMatrixWorld();
  const iGrop = hel.position.y < -0.35; skuggaF.position.set(hel.position.x, iGrop ? -D_ + 0.003 : 0.003, hel.position.z); skuggaF.visible = iGrop || hel.position.z - Z0 > EH + 0.3 || hel.position.z - Z0 < EV - 0.3 || hel.position.x > 1;
  sol.position.copy(hel.position).add(SOL_OFF); sol.target.position.copy(hel.position); sol.target.updateMatrixWorld();
  if (TROLL) { let L = s.tr?.(t) ?? null; if (L && s.trNos) { const u = mjukk((t - s.trNos[0]) / (s.trNos[1] - s.trNos[0])); if (u > 0) { const n = nosen().add(new THREE.Vector3(0, 0.1, 0)), p = L.p.clone().lerp(n, u); p.y += 0.25 * Math.sin(PI * u) * (1 - u); L = { ...L, p, vila: mjukk((t - s.trNos[1]) / 0.3), rikt: new THREE.Vector3(-0.8, 0, 0.5), lut: 0, nick: 0 }; } } if (L) L.blink = [6.2, 9.0, 13.2, s.b - 1.2]; TROLL.stall(t, L); TROLL.grupp.traverse(o => { if (o.isMesh) o.renderOrder = 12; }); }
  scen.onBeforeRender = () => {}; window.FAGLAR_T = t; vandKort(); r.render(scen, kam); ansikte(); blankaR(t); ansikteLilla(); const fp = fruktP(t); if (fp) fruktDel('tre-1', fp, t > FRUKT_.pu ? -7 * (t - FRUKT_.pu) : 0.1, 1);
  let h = '';
  for (const [t0, z, y, st, n] of s.damm ?? []) { const u = t - t0; if (u < 0 || u > 1.1) continue; const p = V3(-0.3, y, z), [x, yb] = tillBild(p), m = Math.abs(yb - tillBild(p.clone().setY(y + 1))[1]); h += damm(x, yb, u, m * st, n, y > -0.1); }
  for (const [t0] of s.jord ?? []) { const u = t - t0; if (u < 0 || u > 0.8) continue; const [x, y] = tillBild(OG.r.clone().add(new THREE.Vector3(0, 0.2, 0))), m = pxPerM(OG.r) * 1080 / H; for (let j = 0; j < 9; j++) { const a = -PI * (0.1 + 0.8 * j / 8), v = 1.1 + 0.5 * Math.sin(j * 5); h += `<circle cx="${(x + (0.2 * Math.cos(a) + v * Math.cos(a) * u) * m).toFixed(1)}" cy="${(y + (0.15 * Math.sin(a) + v * Math.sin(a) * u + 4.5 * u * u) * m).toFixed(1)}" r="${(m * (0.014 + 0.008 * (j % 3))).toFixed(1)}" fill="#7a4e33" opacity="${(1 - R(u, 0.5, 0.8)).toFixed(2)}"/>`; } }
  for (const [j, t0] of (s.saft ?? []).entries()) if (t > t0 && t < t0 + 0.9) { const [x, y] = tillBild(rosieMun()); h += saft(x, y, t - t0, j + 1, 5, 0.6); }
  STK.forEach((S, i) => { const t1 = S.ord + 2.4; if (t > S.ord - 0.3 && t < Math.min(t1, s.b)) h += klistermarke(t, { x: 170, y: 170, d: 190, t0: S.ord, t1: Math.min(t1, s.b), siffra: String(i + 1), tilt: [-5, 4, -4][i] }); });
  h += ritaKrita(t); if (t < NER[1]) h += titel(t);
  const e = t - RING_T; if (e >= 0) { const rr = e < 1.6 ? 1400 + (460 - 1400) * mjukk(e / 1.0) : 460 * (1 - mjukk((e - 1.6) / 0.6)), [x1, y1] = tillBild(OG.r), [x2, y2] = tillBild(OG.l), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + 40;
    const ring = 'M' + Array.from({ length: 721 }, (_, j) => { const a = j / 720 * 2 * PI, q2 = rr * (1 + 0.007 * Math.sin(3 * a + t * 0.5) + 0.008 * Math.sin(5 * a - t * 0.4)); return `${(cx + q2 * Math.cos(a)).toFixed(1)} ${(cy + q2 * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
    h += `<path d="M-50 -50H1970V1130H-50Z ${rr > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>` + (rr > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, rr / 4).toFixed(1)}" stroke-linejoin="round"/>` : ''); }
  if (q.has('text')) { const M = MALIN.find(([a, , l]) => t >= a && t < a + l), tx = M && TEXT_[M[1]]; h += `<g font-family="Fredoka" font-weight="600" font-size="44" text-anchor="middle">${tx ? `<text x="960" y="1030" fill="#fffdf6" stroke="#3a2c28" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${tx}</text>` : ''}</g>`; }   // &text: Malins repliker som text, bara för granskning utan röst
  ov.innerHTML = h; };
const TEXT_ = Object.fromEntries((await (await fetch('../dinon-sitter-fast/rost.txt')).text()).split('\n').filter(Boolean).map(l => { const m = l.match(/^(\S+)\s+\[[^\]]*\]\s*(.*)$/); return [m[1], m[2]]; }));

// titeln, samma som avsnitt 1 med nytt nummer
const TI = 'Dinoland', UNDER = 'Avsnitt 2', FS = 190, POP0 = -0.1, POPD = 0.09; await document.fonts.load(`700 ${FS}px Fredoka`, TI + UNDER);
const mcT = document.createElement('canvas').getContext('2d'); mcT.font = `700 ${FS}px Fredoka`; const BOK = [...TI].map((c, i) => ({ c, x: mcT.measureText(TI.slice(0, i)).width + mcT.measureText(c).width / 2 - mcT.measureText(TI).width / 2 })), POP_U = POP0 + BOK.length * POPD + 0.35;
const popK = (u, m, d) => u >= 1 ? 1 : m * Math.sin(Math.min(u, 1) * PI * 0.62) / Math.sin(PI * 0.62) - (u > 0.6 ? d * (u - 0.6) / 0.4 : 0);
function titel(t) { const [cx, cy0] = tillBild(TP), cy = cy0 - 20 - 260 * mjukk((t - NER[0] - 0.2) / 1.0); let h = [[-760, -250, 1.0], [690, -190, 0.8], [-610, 330, 0.7], [760, 360, 0.9]].map(([mx, my, k], j) => `<g transform="translate(${(cx + mx + 14 * t * (j % 2 ? -1 : 1)).toFixed(1)} ${(cy + my).toFixed(1)}) scale(${k})" fill="#FFFDF6" opacity="0.38"><ellipse cx="0" cy="10" rx="150" ry="42"/><circle cx="-55" cy="-8" r="48"/><circle cx="20" cy="-26" r="62"/><circle cx="85" cy="0" r="40"/></g>`).join('') + `<g font-family="Fredoka" font-weight="700" font-size="${FS}" text-anchor="middle">`;
  BOK.forEach((b, i) => { const u = (t - POP0 - i * POPD) / 0.32; if (u > 0) h += `<g transform="translate(${(cx + b.x).toFixed(1)} ${(cy + 50 + 14 * Math.sin(PI * (t / 0.72 - 0.18 * i))).toFixed(1)}) rotate(${(3 * Math.sin(PI * (t / 1.44 - 0.2 * i))).toFixed(2)}) scale(${Math.max(0, popK(u, 1.18, 0.18)).toFixed(3)})"><text fill="#C8364A" stroke="#FFFDF6" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${b.c}</text></g>`; });
  const u = (t - POP_U) / 0.32; if (u > 0) h += `<g transform="translate(${cx.toFixed(1)} ${(cy + 50 + FS * 0.72).toFixed(1)}) scale(${Math.max(0, popK(u, 1.12, 0.12)).toFixed(3)})"><text font-size="92" fill="#FFFDF6" stroke="#C8364A" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${UNDER}</text></g>`; return h + '</g>'; }

// ---- ljudet ----
window.DURATION = T;
for (const s of SC) if (s.stomm) { const [a, b, x] = s.stomm; let n = 0; for (let t = a; t < b; t += 1 / 240) if ((x(t + 1 / 240) - x(t)) * 240 > 0.8 && [0.25, 0.67].some(f => Math.floor(x(t + 1 / 240) - f) > Math.floor(x(t) - f))) { lj(t, `dino-steg-${n % 4 + 1}`, 0.42 * (n % 2 ? 0.8 : 1)); n++; } }
{ const MU = 'assets/ljud/musik/dino/', add = o => L_.push(o); add({ t: 0, fil: MU + 'dino-jingel-b.m4a', vol: 0.38 }); add({ t: INTRO + 2.4, fil: MU + 'dino-badd.m4a', vol: 0.2, langd: HEJ - INTRO - 1.9, loop: true, fadeIn: 2, fade: 1.5 }); add({ t: HEJ, fil: MU + 'dino-slut.m4a', vol: 0.45, langd: T - HEJ, fadeIn: 0.8, fade: 1.5 });
  add({ t: 0, fil: EFF + 'dino-natur/dino-natur-1.m4a', vol: 0.1, langd: RING_T + 1.5, loop: true, fadeIn: 1, fade: 1.5 }); lj(0.2, 'fagelkvitter-1-stark', 0.5, { langd: INTRO + 1.5, fadeIn: 0.8, fade: 1.2 }); lj(NER[0] + 0.1, 'swoosh-1', 0.7); lj(POP_U + 0.05, 'pop-1', 0.4); BOK.forEach((b, i) => { if (i % 2 === 0) lj(Math.max(0, POP0 + i * POPD + 0.05), i % 4 ? 'pop-4' : 'pop-1', i % 4 ? 0.9 : 0.45); });
  if (q.has('rost')) for (const [t, id] of MALIN) add({ t, fil: `produktion/da2/dinon-sitter-fast/rost/${id}.m4a`, vol: 2.5 }); }
window.LJUD = L_.filter(c => c.t < T && c.vol > 0.001).sort((a, b) => a.t - b.t);
window.TIDER = { langd: +T.toFixed(2), malin: MALIN.map(([t, k, l]) => [k, +t.toFixed(2), +(t + l).toFixed(2)]), scener: SC.map((s, i) => [i + 1, +s.a.toFixed(2), +s.b.toFixed(2), s.kam.map(k => +k[0].toFixed(2))]), stockar: STK.map(S => ({ duns: S.duns, ord: S.ord, putt: S.putt })), ZS, LZ, EH, EV };
window.FILM = { figurer, stockar, SC, MALIN, STK, RULL, V3, G, EH, EV, STOCK, get akt() { return AKT; }, matt: t => { const s = figurer(t); return { rn: nosen(), ln: s.l ? lillaNos() : null, ro: ogonMitt(), lo: s.l ? lillaOgon() : null, rosie: hel.position.clone(), lilla: s.l ? LILLA.grp.position.clone() : null }; } };   // för mätningarna (koll.mjs)
}
