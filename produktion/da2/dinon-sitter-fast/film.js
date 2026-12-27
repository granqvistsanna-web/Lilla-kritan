// Dinoland 2, "Dinon sitter fast": hela filmen (grov version, steg 2 i format/dinoland.md). Läggs in sist i bas.html:s modul av index.html.
// Alla z räknas från gropens mitt (Z0). Rosa dinon tittar mot +z (höger i bild), lilla dinon mot −z. Gropens kanter: EH (höger, lilla dinons ände) och EV.
// Tidslinjen räknas ur replikernas längder (rost-langd.json). &form=fot (standard, jättefotspåret, Sannas val 23/12) | org | rund byter gropens form, inget annat behöver ändras.
{   // eget block: namnen här krockar inte med basens
const Z0 = -9, A_ = 2.6 /* större grop (Sanna 23/12: "make the grop more large"): fotspåret ca 5,8 × 3,1 m, i provet 4,5 × 2,4; djupet kvar så att huvudet syns */, D_ = 1.0, FORM = q.get('form') ?? 'fot', SKJUT = FORM === 'fot' ? 0.45 : 0.6 /* växer bakåt: kanten mot lilla dinon ligger kvar */, pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;
const SPARG = [], PUTS = [];   // de andra spårens gropar (göms i dalen), och det som ställs varje bildruta före ritningen
const G = (() => { const A = A_, B = 1.15, D = D_, K = 0.9, N = 144;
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
  const FOT = [[0, 0.75, 1.2], [0, -0.3, 1.05], [-0.95, -1.55, 0.55], [0, -2.1, 0.62], [0.95, -1.55, 0.55]];   // fotspåret: [x, z, radie], hälen mot lilla dinon
  // hälens, trampdynans och tårnas ytterkant som radie per vinkel, utjämnad (±0,1 rad) så att tårna blir runda utan hack
  const NT = 720, FR = (() => { const r0 = Array.from({ length: NT }, (_, i) => { const c = Math.cos(i / NT * 2 * Math.PI), s = Math.sin(i / NT * 2 * Math.PI); let rr = 0; for (const [cx, cz, R] of FOT) { const b = c * cx + s * cz, d = b * b - (cx * cx + cz * cz - R * R); if (d >= 0) rr = Math.max(rr, b + Math.sqrt(d)); } return rr; });
    return r0.map((_, i) => { let v = 0, w = 0; for (let j = -24; j <= 24; j++) { const g = Math.exp(-((j / 9) ** 2)); v += g * r0[(i + j + NT) % NT]; w += g; } return v / w; }); })();
  const fotR = th => { const u = ((th / (2 * Math.PI)) % 1 + 1) % 1 * NT, i = Math.floor(u); return FR[i % NT] + (FR[(i + 1) % NT] - FR[i % NT]) * (u - i); };
  const P = (th, k = 1) => { const c = Math.cos(th), s = Math.sin(th);   // [x, z − Z0]; sin > 0 är änden mot lilla dinon och stockarna
    if (FORM === 'rund') return [B * k * pw(c, 0.5), A * k * pw(s, 0.5) - SKJUT];
    if (FORM === 'fot') { const rr = fotR(th); return [1.3 * k * rr * c, 1.3 * k * rr * s - SKJUT]; }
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
  // fler likadana spår på rad mot kullarna: [x, z, vridning]; tårna pekar dit jättedinon gick
  const SPAR = FORM === 'fot' ? [[6.3, -4.8, -0.75], [15, -6.8, -1.2], [26, -8.2, -1.4]] : [], flytt = ([x, z], [sx, sz, a]) => [sx + x * Math.cos(a) + z * Math.sin(a), sz - x * Math.sin(a) + z * Math.cos(a)];
  const R = 2000, markA = (() => { const f = new THREE.Shape([[-R, -R], [R, -R], [R, R], [-R, R]].map(p => new THREE.Vector2(...p))); f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1)), ...SPAR.map(S => new THREE.Path(Array.from({ length: N }, (_, i) => { const [x, z] = flytt(P(i / N * 2 * Math.PI), S); return new THREE.Vector2(x, -(Z0 + z)); })))); return new THREE.ShapeGeometry(f); })();
  const tra = duk(256, 256, (g, w) => { g.fillStyle = '#e2bb80'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b98a52'; g.lineWidth = 5; for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(w / 2 + 4, w / 2 - 3, i * 20, i * 19, 0.3, 0, 2 * Math.PI); g.stroke(); } g.lineWidth = 12; g.strokeStyle = '#7b4f30'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 6, 0, 2 * Math.PI); g.stroke(); });
  const ring = (ut, farg, op) => { const f = new THREE.Shape(Array.from({ length: N }, (_, i) => { const th = i / N * 2 * Math.PI, [x, z] = P(th), k = 1 + ut * (1 + 0.5 * Math.sin(4 * th + 2) + 0.35 * Math.sin(7 * th)); return new THREE.Vector2(x * k, -(Z0 + (z + SKJUT) * k - SKJUT)); }));
    f.holes.push(new THREE.Path(punkter(0, 2 * Math.PI).slice(0, -1))); const m = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ color: farg, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.002; scen.add(m); return m; };
  const ringar = [ring(0.2, '#8fa862', 0.6), ring(0.11, '#a17a52', 0.9)];
  for (const [x, z, a] of SPAR) { const g = new THREE.Group(); for (const m of [vagg, botten, ...ringar]) { const k = m.clone(); k.position.z -= Z0; if (m === vagg || ringar.includes(m)) k.position.z = -Z0; g.add(k); } g.position.set(x, 0, Z0 + z); g.rotation.y = a; scen.add(g); SPARG.push(g); }
  // det gula kritstrecket runt fotspåren i översikten: ett band på marken som ritas från tårna och runt; de andra spåren tänds efteråt
  const runt = (() => { const p = [], ix = []; for (let i = 0; i <= N; i++) { const th = -Math.PI / 2 + i / N * 2 * Math.PI, [x, z] = P(th), u = 0.012 * Math.sin(9 * th) + 0.008 * Math.sin(23 * th); for (const k of [1.035 + u, 1.105 + u * 0.5]) p.push(x * k, 0.012, (z + SKJUT) * k - SKJUT); if (i < N) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; })();
  const RUNT_ = [[0, 0, 0], ...SPAR].map(([x, z, a]) => { const m = new THREE.Mesh(runt.clone(), new THREE.MeshBasicMaterial({ color: '#FFD43B', side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); m.position.set(x, 0, Z0 + z); m.rotation.y = a; m.visible = false; scen.add(m); return m; });
  const kant = (th, ut) => { const [x, z] = P(th); return new THREE.Vector3(x * (1 + ut), 0, Z0 + (z + SKJUT) * (1 + ut) - SKJUT); };
  const STENAR = [], BLOMMOR = [];   // skakar när jättedinon går
  // småstenar på den bara jorden
  for (const [th, s] of [[0.4, 0.06], [1.25, 0.045], [2.0, 0.065], [-0.9, 0.05], [3.0, 0.05]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 10), new THREE.MeshBasicMaterial({ color: slump() < 0.5 ? '#b9ab95' : '#a89a84' }));
    m.scale.set(1.3, 0.55, 1); m.position.copy(kant(th, 0.07)); m.position.y = s * 0.3; scen.add(m); STENAR.push([m, s * 0.3]); }
  // rötter ur väggen på bortre sidan
  for (const [th, djup, l] of [[0.5, 0.25, 0.4], [-0.45, 0.42, 0.32]]) { const [x, z] = P(th), [xb, zb] = P(th, KB(th)), u = djup / D, p = new THREE.Vector3(x + (xb - x) * u, -djup, Z0 + z + (zb - z) * u);
    const kurva = new THREE.CatmullRomCurve3([p.clone().add(new THREE.Vector3(0.08, 0.03, 0)), p, p.clone().add(new THREE.Vector3(-l * 0.55, -0.03, 0.1)), p.clone().add(new THREE.Vector3(-l * 0.9, -0.18, 0.2)), p.clone().add(new THREE.Vector3(-l * 0.85, -0.36, 0.14))]);
    scen.add(new THREE.Mesh(new THREE.TubeGeometry(kurva, 16, 0.024, 8), new THREE.MeshBasicMaterial({ color: '#b48d63' }))); }
  // blommor vid kanten, på bortre sidan och i ändarna (inte framför kameran)
  const blomma = farg => duk(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#6f9149'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2, h - 4); g.quadraticCurveTo(w / 2 - 14, h * 0.6, w / 2, h * 0.3); g.stroke();
    g.fillStyle = '#7da055'; g.beginPath(); g.ellipse(w / 2 + 16, h * 0.68, 18, 8, -0.6, 0, 2 * Math.PI); g.fill();
    g.fillStyle = farg; for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * Math.PI - 0.3; g.beginPath(); g.ellipse(w / 2 + 24 * Math.cos(a), h * 0.3 + 24 * Math.sin(a), 20, 15, a, 0, 2 * Math.PI); g.fill(); }
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, h * 0.3, 13, 0, 2 * Math.PI); g.fill(); });
  for (const [th, ut, farg, st] of [[0.15, 0.3, '#fffdf6', 0.55], [0.8, 0.26, '#f6a8c8', 0.46], [-0.7, 0.3, '#fffdf6', 0.5], [-1.3, 0.3, '#f6a8c8', 0.52], [-0.25, 0.3, '#f6a8c8', 0.44]]) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: blomma(farg), transparent: true, depthWrite: false })); m.scale.set(st * 0.5, st, 1); m.center.set(0.5, 0.02); m.position.copy(kant(th, ut)); m.userData.blomma = true; scen.add(m); BLOMMOR.push(m); }
  mark.geometry = markA; mark.material.map.repeat.set(1 / 16, 1 / 16); scen.traverse(o => { if (o.material?.isShadowMaterial) o.geometry = markA; });
  for (const o of scen.children) if (o.isSprite) { o.material.depthTest = true; o.renderOrder = o.position.x < 0 ? 12 : 0.8; }   // tuvorna bakom en stock ska inte synas igenom den
  for (const o of scen.children) if (o.isSprite && !o.userData.blomma && (Math.hypot(o.position.x / (o.position.x < 0 ? 3.1 : 2.1), (o.position.z - Z0 + SKJUT) / 3.5) < 1 || SPAR.some(([x, z]) => Math.hypot(o.position.x - x, o.position.z - Z0 - z) < 3.2))) o.visible = false;
  const th = Math.PI / 2; return { EH: P(th)[1], EV: P(-th)[1], VH: P(th, KB(th))[1] - 0.04, P, KB, tra, STENAR, BLOMMOR, TUVOR: scen.children.filter(o => o.isSprite && !o.userData.blomma && o.visible), RUNT_, N }; })();
const { EH, EV, VH } = G, PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, Z0 + z);
const R = (t, a, b) => mjukk((t - a) / (b - a)), pl = (t, a, b, r = 0.2) => R(t, a, a + r) * (1 - R(t, b - r, b)), puls = (t, a, d) => t > a && t < a + d ? Math.sin(PI * (t - a) / d) : 0;

// ---- stockarna: riktiga cylindrar. Rullningen räknas en gång i små steg: på gräset, över kanten, fritt fall, studs, och rullar till sin plats ----
const RAD = [0.17, 0.31, 0.45], LB = 1.35, vid = f => Math.min(...Array.from({ length: 181 }, (_, i) => f(i / 180 * PI)).filter(p => Math.abs(p[0]) <= LB / 2).map(p => p[1]));   // kanten där stockens ändar vilar: den runda hälen går innanför EH
const EL = vid(th => G.P(th)), VL = vid(th => G.P(th, G.KB(th))), ZS = [0, 0, Math.min(VH, EL + (VL - EL) * (1 - RAD[2]) / D_ - 0.02) - RAD[2]]; ZS[1] = ZS[2] - 2 * Math.sqrt(RAD[2] * RAD[1]); ZS[0] = ZS[1] - 2 * Math.sqrt(RAD[1] * RAD[0]);   // den lilla längst in, så de blir en trappa mot lilla dinon
const LZ = RAD.map(r0 => EH + r0 + 0.32), TOPP = RAD.map(r0 => -D_ + 2 * r0);   // platsen på gräset, ovansidan nere i gropen
// Riktigare stockar (Sanna 23/12: "polish stockar make look more real"): barkfåror och kvistar i vaxkrita, ojämn rundning, sneda årsringar med torksprickor, ljus uppifrån som står still när stocken rullar
const slumpare = f => () => (f = (f * 16807) % 2147483647) / 2147483647, dukT = (w, h, rita) => { const c = document.createElement('canvas'); c.width = w; c.height = h; rita(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };
const BARK = ['#a58562', '#9b7a58', '#91714f'], barkT = i => dukT(1024, 1024, (g, w, h) => { const sl = slumpare(11 + 7 * i), varv = rita => [-w, 0, w].forEach(rita); g.fillStyle = BARK[i]; g.fillRect(0, 0, w, h); g.lineCap = 'round';
  const nf = [13, 19, 25][i], bana_ = (x0, y0, l, am, fas) => { g.beginPath(); for (let k = 0; k <= 14; k++) { const y = y0 + l * k / 14, x = x0 + am * Math.sin(y / 95 + fas) + 0.4 * am * Math.sin(y / 37 + 2 * fas); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
  for (let j = 0; j < 260; j++) { const x = w * sl(), y = h * sl() - 60, l = 60 + 190 * sl(), fas = 6 * sl(); g.strokeStyle = sl() < 0.55 ? 'rgba(206,176,134,0.36)' : 'rgba(116,82,52,0.30)'; g.lineWidth = 5 + 11 * sl(); varv(d => bana_(x + d, y, l, 9, fas)); }   // vaxkritans breda drag
  for (let j = 0; j < nf; j++) for (let y = -120 * sl(); y < h; ) { const x = (j + 0.5 + 0.35 * (sl() - 0.5)) / nf * w, l = 150 + 260 * sl(), fas = j * 1.7 + 3 * sl(), br = (260 / nf) * (0.45 + 0.45 * sl());   // fåran, med en ljus kant bredvid
    g.lineWidth = br * 0.55; g.strokeStyle = 'rgba(222,194,152,0.55)'; varv(d => bana_(x + d + br * 0.75, y + 8, l * 0.94, 12, fas)); g.lineWidth = br; g.strokeStyle = 'rgba(84,54,34,0.85)'; varv(d => bana_(x + d, y, l, 12, fas)); y += l + 14 + 40 * sl(); }
  for (const [x, y, q2] of [[0.22, 0.3, 1], [0.64, 0.7, 0.8], [0.9, 0.22, 0.65]]) varv(d => { const k = 58 * q2 * (1.25 - 0.2 * i); for (const [e, f] of [[1.25, '#6b4830'], [1.0, '#c09a6c'], [0.7, '#7d5638'], [0.48, '#cda777'], [0.2, '#5d3c26']]) { g.fillStyle = f; g.beginPath(); g.ellipse(x * w + d, y * h, k * e * 0.8, k * e * 1.15, 0.12, 0, 2 * PI); g.fill(); } });   // kvistar
  for (let j = 0; j < 26000; j++) { g.fillStyle = sl() < 0.5 ? 'rgba(255,240,214,0.16)' : 'rgba(60,36,20,0.16)'; g.fillRect(w * sl(), h * sl(), 2.5, 2.5); } });
const VEDT = i => dukT(1024, 1024, (g, w) => { const sl = slumpare(31 + 5 * i), m = w / 2, ox = 34 - 22 * i, oy = -26 + 16 * i, ringP = (k, e = 0) => { g.beginPath(); for (let a = 0; a <= 72; a++) { const v = a / 72 * 2 * PI, rr = m * k * (1 + (1 - k) * 0.06 * Math.sin(3 * v + i) + 0.012 * Math.sin(5 * v + 2 * i) + e), x = m + ox * (1 - k) + rr * Math.cos(v), y = m + oy * (1 - k) + rr * Math.sin(v); a ? g.lineTo(x, y) : g.moveTo(x, y); } };
  g.fillStyle = '#6b4830'; g.fillRect(0, 0, w, w); ringP(0.93); g.fillStyle = '#b98d5c'; g.fill(); ringP(0.89); g.fillStyle = '#ecd0a0'; g.fill();
  const gr = g.createRadialGradient(m + ox, m + oy, 0, m, m, m * 0.88); gr.addColorStop(0, 'rgba(196,134,78,0.75)'); gr.addColorStop(0.45, 'rgba(214,160,100,0.38)'); gr.addColorStop(1, 'rgba(236,208,160,0)'); ringP(0.89); g.fillStyle = gr; g.fill();
  for (let k = 0.84, j = 0; k > 0.06; j++) { ringP(k); g.lineWidth = 5 + 7 * sl(); g.strokeStyle = `rgba(150,98,54,${(0.38 + 0.4 * sl()).toFixed(2)})`; g.stroke(); k -= [0.13, 0.095, 0.07][i] * (0.65 + 0.7 * sl()); }
  g.fillStyle = '#9a653a'; g.beginPath(); g.arc(m + ox, m + oy, 17, 0, 2 * PI); g.fill(); g.lineCap = 'round';
  for (const [v, l0, l1] of [[0.5, 0.06, 0.5], [2.5, 0.1, 0.38], [4.3, 0.05, 0.62], [5.6, 0.62, 0.86]]) { g.strokeStyle = 'rgba(112,70,38,0.8)'; for (let k = 0; k < 10; k++) { const p = u => { const q2 = l0 + (l1 - l0) * u, vv = v + 0.05 * Math.sin(9 * u + v); return [m + ox * (1 - q2) + m * q2 * Math.cos(vv), m + oy * (1 - q2) + m * q2 * Math.sin(vv)]; }; g.lineWidth = 9 * (1 - k / 10) + 2; g.beginPath(); g.moveTo(...p(k / 10)); g.lineTo(...p((k + 1) / 10)); g.stroke(); } }   // torksprickor
  for (let j = 0; j < 14000; j++) { g.fillStyle = sl() < 0.5 ? 'rgba(255,248,228,0.22)' : 'rgba(130,84,46,0.14)'; g.fillRect(w * sl(), w * sl(), 2.5, 2.5); } });
const STOCK = RAD.map((rad, i) => { const bt = barkT(i), vt = VEDT(i), ytter = new THREE.MeshLambertMaterial({ map: bt, emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0.42, color: 0x8c8c8c, fog: false }), ma = [ytter, new THREE.MeshBasicMaterial({ map: vt, fog: false }), new THREE.MeshBasicMaterial({ map: vt, fog: false })];
  const geo = new THREE.CylinderGeometry(rad, rad, LB, 96, 24), pp = geo.attributes.position; for (let j = 0; j < pp.count; j++) { const x = pp.getX(j), z = pp.getZ(j), y = pp.getY(j), v = Math.atan2(z, x), q2 = 1 + 0.016 * Math.sin(3 * v + i) + 0.01 * Math.sin(7 * v + 2 * y + i) + 0.012 * Math.sin(4.2 * y + 2 * v); pp.setX(j, x * q2); pp.setZ(j, z * q2); } geo.computeVertexNormals();
  const grp = new THREE.Group(), m = new THREE.Mesh(geo, ma);
  m.rotation.z = PI / 2; m.castShadow = true; const rull = new THREE.Group(); rull.add(m); grp.add(rull); grp.visible = false; scen.add(grp); return { grp, rull, m, ma, rad }; });
const RULL = RAD.map((rad, i) => { const dt = 1 / 240, ut = [], v0 = [1.3, 1.2, 1.35][i], g = 9.8; let z = LZ[i], y = rad, v = 0, rot = 0, fas = 0, phi = 0, w = 0, vy = 0, duns = null, tk = 0, za = 0, vlan = 0, T3 = 0;
  for (let k = 0; k < 240 * 6; k++) { ut.push([z, y, rot]);
    if (fas === 0) { v = Math.min(v0, v + (i === 2 ? 9 : 5) * dt); z -= v * dt; rot -= v * dt / rad; if (z <= EL) { fas = 1; w = v / rad; } }
    else if (fas === 1) { w += g / (1.5 * rad) * Math.sin(phi) * dt; phi += w * dt; rot -= w * dt * 1.0; z = EL - rad * Math.sin(phi); y = rad * Math.cos(phi); if (phi > 0.95) { fas = 2; v = w * rad * Math.cos(phi) * 0.75; vy = -w * rad * Math.sin(phi); } }
    else if (fas === 2) { vy -= g * dt; y += vy * dt; z -= v * dt; rot -= v * dt / rad; z = Math.max(z, ZS[i]); if (y <= -D_ + rad) { y = -D_ + rad; if (duns === null) { duns = k * dt; } if (vy < -1.2) { vy = -0.17 * vy; } else { fas = 3; tk = 0; za = z; T3 = Math.max(0.35, 2 * (za - ZS[i]) / Math.max(0.9, v)); } } }
    else { const u = Math.min(1, (tk += dt) / T3), z1 = za + (ZS[i] - za) * (1 - (1 - u) ** 2); rot -= (z - z1) / rad; z = z1; if (u >= 1) break; } }
  return { ut, duns, T: ut.length / 240, over: ut.findIndex(p => p[0] <= EL) / 240, start: () => 0 }; });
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

// lilla dinon lite mindre (Sanna 23/12: "should yellow dino be a bit smaller"): allt som räknas ur hennes mått skalas en gång här
const LS = 0.84; LILLA.S *= LS; for (const n in LILLA.FOT0) LILLA.FOT0[n].multiplyScalar(LS); LILLA.skugga.scale.setScalar(LS);
// hon går (Sanna 23/12: "can yellow dino walk not only jump"): gångens fötter ur avsnitt 1 (IK, foten står still på marken, kroppen glider fram), åt båda hållen. ga(...) = [[t0, t1, z0, z1], …] → z(t)
const ga = S => t => { let z = S[0][2]; for (const [a, b, z0, z1] of S) if (t >= a) z = z0 + (z1 - z0) * _ramp(Math.min(1, (t - a) / (b - a)), 0.16); return z; };
// når benet inte fram till m lyfter foten rakt upp i stället för att släpas efter kroppen (Sanna 24/12: "fix the last foot slides")
function naNer(f, m) { const L = LILLA, [o, n] = L.BEN_L.find(b => b[2] === f), h = VARLD(L.B[o]), k = VARLD(L.B[n]), R2 = (0.985 * (h.distanceTo(k) + k.distanceTo(VARLD(L.B[f])))) ** 2, dz = m.z - h.z; if (dz * dz < R2) m.y = Math.max(m.y, h.y - Math.sqrt(R2 - dz * dz)); return m; }
function gaFot(t, zf, per, rot, x = 0) { const L = LILLA, v = Math.abs(zf(t + 0.03) - zf(t - 0.03)) / 0.06, ut = Math.min(1, v / 0.25), cr = Math.cos(rot), sr = Math.sin(rot), fas = 2 * PI * t / per;
  vridL('hips', 0, 0, 0.008 * ut * Math.sin(fas)); const mal = (f, p) => { const q2 = t / per + p, n = Math.floor(q2), del = q2 - n, F = L.FOT0[f], plant = c => zf((c - p + 0.275) * per); let z, l = 0;
    if (del < 0.55) z = plant(n); else { const u = (del - 0.55) / 0.45, a0 = plant(n), b0 = plant(n + 1); z = a0 + (b0 - a0) * mjukk(u); l = 0.075 * LS * Math.sin(PI * u) * Math.min(1, Math.abs(b0 - a0) / 0.25); }
    return naNer(f, new THREE.Vector3(x + F.x * cr + F.z * sr, F.y + l, Z0 + z - F.x * sr + F.z * cr)); };
  for (let k = 0; k < 2; k++) { lillaIK(mal); L.grp.position.y -= Math.min(...L.BEN_L.map(([, , , ta]) => VARLD(L.B[ta]).y - L.FOT0[ta].y)); } L.grp.position.y += 0.022 * LS * ut * Math.sin(2 * fas + 0.6); L.grp.updateMatrixWorld(true); lillaIK(mal); lillaSula(0); return { ut, fas }; }
const stegLjud = (zf, a, b, per, vol = 0.4) => { let n = 0; for (let t = Math.ceil(a / (per / 2)) * per / 2; t < b; t += per / 2) if (Math.abs(zf(t + 0.03) - zf(t - 0.03)) / 0.06 > 0.25) lj(t, `dino-steg-liten-${n++ % 4 + 1}`, vol); };

const BENR = [['frontLeg.L_01', 'frontLwr.L', 'frontToe.L'], ['frontLeg.R_01', 'frontLwr.R', 'frontToe.R'], ['rearLeg.L_01', 'rearHorselink.L', 'rearToe.L'], ['rearLwr.R', 'rearHorselink.R', 'rearToe.R']], SVR = ['tail_01', 'tail3', 'tail4', 'tail_04'], SVL = ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05'];
// E (scenens tillägg): huk, tip (nos ner +, upp −, rad), ner (kroppen lägre, bara när gropens kant gömmer den), nick, sned, vift, vand (ansiktet mot kameran), fot (ett framben lyfts), spring (cykler), sv (springets vikt)
const SVX_ = [0, 0, 0, 0];
function poseR(t, k, E) {
  vila(); hel.rotation.order = 'YXZ'; hel.rotation.z = 0; const huk = Math.max(-0.35, k.huk + (E.huk ?? 0)), l = Math.min(1, k.luft * 1.2);
  if (E.spring !== undefined) { klippPa(SPRING, E.spring, E.sv, 0.7); SVR.forEach((n, i) => SVX_[i] = 0.2 * E.sv * Math.sin(2 * PI * E.spring - 0.7 * i)); }
  else for (const [o, n, f] of BENR) { if (l > 0) BENLYFT(o, n, 0.5 * l); else if (huk > 0) { vrid(o, -26 * RG * huk, 0, 0); vrid(n, 58 * RG * huk, 0, 0); vrid(f, -30 * RG * huk, 0, 0); } }
  if (E.fot > 0) BENLYFT('frontLeg.L_01', 'frontLwr.L', 0.5 * E.fot);
  if (E.spark) { const w = E.spark; BENLYFT('rearLeg.L_01', 'rearHorselink.L', w * (0.5 + 0.5 * Math.sin(2 * PI * 2.6 * t))); BENLYFT('rearLwr.R', 'rearHorselink.R', w * (0.5 - 0.5 * Math.sin(2 * PI * 2.6 * t))); }   // bakbenen sparkar mot väggen
  DEL(12 * huk - 10 * k.luft + 40 * k.hal + (E.nick ?? 0), 38 - (E.vand ?? 12), E.sned ?? 0); vrid('chest', 5 * RG * huk + 1.6 * RG * Math.sin(2 * PI * t / 3.1), 0, 0);
  SVR.forEach((n, i) => vrid(n, -k.sva * 0.7 + (E.svUpp ?? 0) + (E.spring !== undefined ? SVX_[i] : 0), 6 * RG * Math.sin(2 * PI * t / 2.3 - 0.6 * i) + (E.vift ?? 0) * 17 * RG * Math.sin(2 * PI * 1.15 * t - 0.7 * i), 0));
  const tip = (E.tip ?? 0) - k.lut; hel.rotation.y = k.rot; hel.rotation.x = tip;
  if (k.mark !== null) stallPa(Z0 + k.z, k.mark); else hel.position.set(0, STA_Y + k.y, Z0 + k.z);
  if (E.spring !== undefined) hel.position.y += 0.075 * E.sv * Math.abs(Math.sin(2 * PI * E.spring + 0.4)) ** 1.5;   // svävet i varje språng
  hel.position.x = k.x; hel.position.y -= E.ner ?? 0; hel.updateMatrixWorld(true);
  if (E.grepp) { const { z, y, w, bage = 0 } = E.grepp, p = VARLD(BEN['frontToe.L']).clone().add(VARLD(BEN['frontToe.R'])).multiplyScalar(0.5); hel.position.z += (Z0 + z - p.z) * w; hel.position.y += (y - p.y) * w + bage; hel.updateMatrixWorld(true); } }   // framtassarna hakar i kanten
function poseL(t, k, E) { const L = LILLA; L.grp.visible = L.skugga.visible = true; for (const n in L.B) L.B[n].quaternion.copy(L.V[n]);
  const huk = Math.max(-0.35, k.huk + (E.huk ?? 0)), tr = 0.02 * Math.max(0, huk), tip = (E.tip ?? 0) - k.lut; L.grp.rotation.order = 'YXZ'; L.grp.rotation.set(tip, k.rot, 0); L.grp.scale.set(1 + 0.4 * tr, 1 - tr, 1 + 0.4 * tr).multiplyScalar(LS);
  const fx = Math.sin(k.rot), fz = Math.cos(k.rot), fram = E.fram ?? 0;   // fram: kroppen skjuts fram över fötterna (putten), fötterna står kvar
  L.grp.position.set(k.x + fx * fram, k.y - 0.15 * huk - (E.ner ?? 0), Z0 + k.z + fz * fram); L.grp.updateMatrixWorld(true); const tuck = 0.07 * k.luft; const G_ = E.ga ? gaFot(t, E.ga, E.per ?? 0.5, k.rot, k.x) : null;
  if (!G_) lillaIK(f => { const F = L.FOT0[f], fr = F.z > 0, dz = k.ben ? (fr ? 0.1 * Math.sin(PI * k.s) * (2 * k.s - 0.6) : -0.13 * Math.sin(PI * k.s) * (1.4 - 2 * k.s)) * k.ben : 0;
    const r0 = new THREE.Vector3(F.x, 0, F.z + dz).applyAxisAngle(new THREE.Vector3(0, 1, 0), k.rot); r0.x += k.x; r0.z += Z0 + k.z; r0.y = (k.mark !== null ? k.mark - (E.ner ?? 0) : k.y + tuck) + F.y; if (E.krats) { const u = 2 * PI * (3.1 * t + (fr === F.x > 0 ? 0.5 : 0)), dz2 = 0.075 * E.krats * Math.cos(u); r0.y += 0.06 * E.krats * Math.max(0, Math.sin(u)); r0.x -= Math.sin(k.rot) * dz2; r0.z -= Math.cos(k.rot) * dz2; } return k.mark !== null && !E.krats && Math.abs(fx) < 0.3 ? naNer(f, r0) : r0; }, () => -tip);
  if (!G_ && k.mark !== null && !E.ner) lillaSula(k.mark);
  const gn = G_ ? 0.06 * G_.ut * Math.sin(2 * G_.fas - 0.5) : 0; vridL('neck_01', 0.5 * ((E.nick ?? 0) * RG + gn + 0.12 * huk + k.hal), 0, 0); vridL('neck1', 0.5 * ((E.nick ?? 0) * RG + gn + 0.12 * huk + k.hal), (E.vand ?? 0) * RG, 0);
  SVL.forEach((n, i) => vridL(n, k.sva + (E.svUpp ?? 0), 0.07 * Math.sin(2 * PI * t / 2.1 - 0.6 * i) + (E.vift ?? 0) * 0.22 * Math.sin(2 * PI * 1.35 * t - 0.6 * i) + (G_ ? 0.12 * G_.ut * Math.sin(G_.fas - 0.6 * i) : 0), 0));
  L.grp.updateMatrixWorld(true); L.skugga.position.set(k.x, (k.y < -0.05 && k.mark !== null ? k.mark : k.z < EH && k.x < 0.8 ? -D_ : 0) + 0.004, Z0 + k.z); L.skugga.rotation.z = k.rot; }
// blicken: [t, mål(), vikt] – målen glider över i varandra på 0,45 s, siktningen görs en gång
function blick(t, B, sik) { if (!B?.length) return; const i = B.findLastIndex(b => t >= b[0]); if (i < 0) return; const c = B[i], p = B[i - 1], m = p ? mjukk((t - c[0]) / 0.6) : 1, mc = c[1]?.(t), mp = p?.[1]?.(t);
  const w = (p ? (p[2] ?? 0.7) * (1 - m) : 0) * (mp ? 1 : 0) + (c[2] ?? 0.7) * m * (mc ? 1 : 0), mal = mc && mp ? mp.clone().lerp(mc, m) : mc ?? mp; if (mal) sik(mal, w); }

// ---- replikerna och ljuden samlas medan scenerna läggs ut ----
const L_ = [], MALIN = [], EFF = 'assets/ljud/effekter/', KEY = Object.keys(ROST_L);
const lj = (t, f, vol = 0.8, x = {}) => L_.push({ t, fil: `${EFF}${f.replace(/-\d+(-stark)?$/, '')}/${f}.m4a`, vol, ...x });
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

// 1. Rosa dinon springer in efter trollsländan. Klipp till en låg bild snett framifrån: hon hoppar efter den tre gånger (Sanna 23/12: "polish running and jumping, maybe add another camera angle")
{ const a = 0, z0 = EV - 6.9, z1 = EV - 3.1, S0 = 3.3, S1 = 5.7, KL_ = 6.3, sp = t => z0 + (z1 - z0) * (u => u < 0.75 ? u * 1.143 : 0.857 + (1 - (1 - (u - 0.75) / 0.25) ** 2) * 0.143)(Math.min(1, Math.max(0, (t - S0) / (S1 - S0))));
  const H = [{ z: z1 }, { t: 7.1, T: 0.5, z: z1 + 0.2, bage: 0.36, sats: 0.75 }, { t: 8.35, T: 0.58, z: z1 + 0.45, bage: 0.56, sats: 0.72 }, { t: 9.6, T: 0.46, z: z1 + 0.6, bage: 0.3, sats: 0.6 }], b = 10.6;
  const fl = TB_([[-0.1, 1.8, z0 + 1.5], [-0.15, 1.6, z1 + 1.85], [-0.25, 1.82, z1 + 1.9], [-0.15, 1.85, z1 + 2.4], [-0.2, 1.62, z1 + 2.35], [-0.3, 2.6, z1 + 5.5]], [[S0 - 0.3, S1 - 0.1], [7.15, 7.5], [8.45, 8.85], [9.1, 9.5], [9.75, 10.7]], { blick: [null, { x: -0.6, z: -1 }, { x: -0.6, z: -1 }, { x: -0.6, z: -1 }, { x: -0.6, z: -1 }] });
  const vS = t => (sp(t + 0.02) - sp(t - 0.02)) / 0.04;
  scenen({ a, b, kam: [[a, ogon(z1 + 0.65, 3.3, 0.95)], [KL_, [V3(-3.8, 0.35, z1 + 3.8), V3(0, 1.16, z1 + 0.75)]]], r: t => t < S1 + 0.1 ? { ...lage(std(sp(t)), t) } : lage(H, t), er: t => t < S1 + 0.1 ? { spring: (sp(t) - z0) / 0.54, sv: Math.min(1, vS(t) / 0.35), nick: -6, tip: 0.07 * Math.sin(2 * PI * (sp(t) - z0) / 0.54) * Math.min(1, vS(t) / 0.8) - 0.1 * pl(t, S1 - 0.45, S1 + 0.1, 0.2) } : { nick: -4 - 4 * R(t, 6.3, 6.6), vift: 0.8 * R(t, 6, 6.5) },
    br: [[-9, t => fl(t)?.p, 0.4]], ur: t => { UT.glad = 0.45; UT.leende = 1; UT.oppen = 0.6 * Math.max(...H.slice(1).map(h => puls(t, h.t, h.T + 0.05))); }, tr: fl, stomm: [S0, S1, t => (sp(t) - z0) / 0.54], blinkR: [6.55, 9.15], damm: [[S1 - 0.35, z1 + 0.25, 0, 0.6, 7], ...H.slice(1).map(h => [h.t + h.T, h.z, 0, 0.55, 7])] });
  hoppLjud(H, 'r', 0.7); lj(S0, 'trollslanda-surr-1', 0.35, { langd: 6.5, loop: true, fadeIn: 0.4, fade: 0.8 }); lj(10.02, 'dinon-glad-1', 0.7);
  sag(S1 + 0.35, 'a01'); T = b; }

// 2. Gropen syns i gräset, hon tittar bara uppåt
let FALLT, FALLTID = 1e9, TIDIG = 1e9;   // TIDIG: ett enda dunk långt borta när gropen syns första gången (24/12), så att "Hör! Det dunkar i marken" i slutet har hörts förut. Ingen replik, hon tittar bara uppåt
{ const a = T, z0 = EV - 2.7, z1 = EV - 0.42, S0 = a + 0.35, S1 = a + 2.6, sp = t => z0 + (z1 - z0) * _ramp((t - S0) / (S1 - S0), 0.18), lz = sp, b = a + 3.7;
  const fl = TB_([[-0.1, 1.72, z0 + 1.9], [-0.1, 1.75, z1 + 1.9], [-0.1, 1.66, z1 + 1.95], [-0.4, 4.2, z1 + 6]], [[a - 0.1, S1 - 0.2], [b + 0.1, b + 0.3], [b + 1.1, b + 2.6]], { blick: [null, { x: -0.7, z: -1 }, { x: -0.7, z: -1 }] });
  scenen({ a, b, kam: [[a, [V3(-6.9, 3.35, EV + 0.9), V3(0, 0.45, EV + 0.55)]]], r: t => lage(std(lz(t)), t), er: t => ({ spring: (lz(t) - z0) / 0.54, sv: Math.min(1, (lz(t + 0.02) - lz(t - 0.02)) / 0.04 / 0.35), nick: -8 }),
    br: [[-9, t => fl(t)?.p, 0.45]], ur: () => { UT.glad = 0.45; }, tr: fl, stomm: [S0, S1, t => (lz(t) - z0) / 0.54] });
  lj(a, 'trollslanda-surr-1', 0.3, { langd: 6, loop: true, fadeIn: 0.2, fade: 1.2 }); sag(a + 0.8, 'a02'); T = b; FALLT = fl; TIDIG = a + 0.15; lj(TIDIG, 'dunk-2', 0.3); lj(TIDIG, 'steg-stor-1', 0.14, { langd: 1.0, fade: 0.5 });

// 3. Framfoten kliver i luften, hon vinglar på kanten. Klipp till en bild ner i gropen: hela fallet syns, hon landar på magen, kanar och tittar upp (Sanna 23/12: "polish fall and improve")
  const c = b, f0 = c + 1.75, f1 = f0 + 0.6, kl = f0 - 0.42, d = f1 + 1.15 + ROST_L['a03-hoppsan'], dz = EV + 1.55, GL = 0.5, vi = t => R(t, c + 0.6, c + 0.8) * (1 - R(t, f0 - 0.1, f0));
  scenen({ a: c, b: d, kam: [[c, ogon(EV + 0.3, 2.75, 0.98)], [kl, sida(EV + 1.5, 0.98, 27, 0.05)]], tr: fl,
    r: t => { const k = lage(std(z1), t), s = Math.min(1, Math.max(0, (t - f0) / (f1 - f0))); if (t < f0) return k;
      return { ...k, z: z1 + (dz - z1) * (1 - (1 - s) ** 1.4) + GL * (1 - Math.exp(-4.5 * Math.max(0, t - f1))), y: t >= f1 ? BOTTEN : 0.22 * Math.sin(PI * Math.min(1, s / 0.55)) - 1.0 * Math.max(0, (s - 0.25) / 0.75) ** 2, mark: t >= f1 ? BOTTEN : null, luft: 0.9 * Math.sin(PI * Math.min(1, s * 1.05)) }; },
    er: t => { const e = Math.max(0, t - f1), up = R(t, f1 + 0.55, f1 + 1.1); return { fot: pl(t, c + 0.2, f0 + 0.2, 0.25) * (0.75 + 0.25 * Math.sin(2 * PI * 2.3 * (t - c))), tip: vi(t) * (0.14 + 0.13 * Math.sin(2 * PI * 1.5 * (t - c - 0.62))) + 0.62 * R(t, f0 - 0.12, f0 + 0.42) * (1 - R(t, f1 + 0.02, f1 + 0.3)) , sned: 5 * vi(t) * Math.sin(2 * PI * 1.5 * (t - c)),
      nick: -7 * (1 - R(t, c + 0.5, c + 0.7)) + 16 * pl(t, f1 - 0.1, f1 + 0.9, 0.2) - 10 * up, vand: 12 + 16 * up, svUpp: -0.32 * R(t, c + 0.6, c + 0.9) * (1 - R(t, f1 + 0.1, f1 + 0.5)), ner: t < f1 ? 0 : 0.17 - 0.09 * Math.exp(-6 * e) * Math.abs(Math.sin(2 * PI * 1.9 * e)), vift: 1.6 * vi(t) }; },
    br: [[-9, t => fl(t)?.p, 0.45], [c + 0.5, P(-0.5, 0, EV + 0.7), 0.6], [f1 + 0.7, KAMMAL, 0.35], [f1 + 1.7, P(0.3, 1.2, EV + 4), 0.5]], ur: t => { UT.glad = t < c + 0.45 ? 0.45 : 0; UT.forv = R(t, c + 0.5, c + 0.65) * (1 - 0.4 * R(t, f1 + 1.5, f1 + 1.8)); ORO = 0.7 * R(t, c + 0.7, c + 0.9); UT.oppen = 0.35 * pl(t, f0 - 0.1, f1, 0.1); }, blinkR: [f1 + 0.06, f1 + 0.75, f1 + 1.05],
    damm: [[f1 - 0.02, dz + 0.15, BOTTEN, 1.0, 14], [f1 + 0.22, dz + 0.55, BOTTEN, 0.6, 8], [c + 0.75, EV, 0, 0.35, 5], [f0 + 0.05, EV, 0, 0.5, 7]], ras: [[c + 0.72, EV + 0.02, 5], [f0, EV + 0.05, 9], [f0 + 0.3, EV + 0.05, 7]] });
  lj(c + 0.6, 'dinon-oj-1', 0.8); lj(c + 0.75, 'sten-gras-1', 0.3, { langd: 0.6, fade: 0.2 }); lj(f0, 'swoosh-1', 0.5); lj(f1 - 0.03, 'duns-1', 1.1); lj(f1 + 0.03, 'prassel-gras-1', 0.4, { langd: 0.8, fade: 0.4 }); sag(f1 + 0.95, 'a03'); FALLTID = f1; T = d; }

// 4. Huvudet kommer upp över kanten, häpet. Hon skakar av sig jorden, svarar och nickar
let SKAK = [1e9, 1e9], FNYS = 1e9; const RZ0 = -0.45;   // där hon står på botten
{ const a = T, upp = a + 0.4, sk = a + 1.75, SKL = 1.25, m1 = sag(a + 3.35, 'a04'), fn = m1 + 0.55, sv = fn + 0.75, sm = sv + 1.3, m2 = sag(sm, 'a05'), b = m2 + 0.35, mj = t => puls(t, sm + 1.15, 0.5) + puls(t, sm + 1.75, 0.5), sks = t => pl(t, sk, sk + SKL, 0.18) * Math.sin(2 * PI * 3 * (t - sk)); SKAK = [sk, sk + SKL]; FNYS = fn;
  // jord på huvudet och nosen, som flyger av när hon skakar sig (Sanna 23/12: "add some dirt to shake off")
  scenen({ a, b, kam: [[a, ogon(RZ0 + 0.55, 1.9, 0.42)]], r: t => ({ ...lage([{ z: RZ0, y: BOTTEN }], t), rot: 0.05 * sks(t) }), er: t => ({ ner: 0.75 * (1 - R(t, upp, upp + 0.75)) - 0.04 * puls(t, upp + 0.6, 0.4) + 0.03 * pl(t, sk - 0.3, sk + SKL, 0.2) + 0.07 * mj(t), sned: 22 * sks(t), nick: 14 * (puls(t, sv + 0.1, 0.38) + puls(t, sv + 0.55, 0.38)) - 8 + 12 * pl(t, sk - 0.3, sk + SKL, 0.25) + 14 * R(t, sk + SKL + 0.1, fn - 0.35) * (1 - R(t, fn - 0.05, fn + 0.1)) - 10 * pl(t, fn - 0.05, fn + 0.45, 0.14) + 5 * mj(t), vand: 44, vift: 0.5 * R(t, sv, sv + 0.4) }),
    br: [[-9, P(-0.6, 0.35, 2.4), 0.35], [a + 1.1, P(-0.5, 1.6, 0.6), 0.25], [sk - 0.1, P(-0.6, 0.35, 2.4), 0.35], [m1 - 1.6, KAMMAL, 0.45], [m2 - 0.6, P(-0.8, 0.5, 3), 0.3]], ur: t => { UT.forv = 0.85 * pl(t, a, sk - 0.2, 0.12); UT.glad = t > sk && t < sk + SKL ? 1 : 0.45 * R(t, sv, sv + 0.3); UT.oppen = 0.5 * puls(t, sv + 0.05, 0.9) + 0.4 * pl(t, fn - 0.04, fn + 0.3, 0.08); UT.full = 0.7 * pl(t, fn - 0.5, fn, 0.15); }, blinkR: [a + 1.0, m1 - 0.5, fn + 0.03, m2 - 0.5], fnys: fn, jord: [0.12, 0.28, 0.45, 0.62, 0.78, 0.95].map(x => [sk + x]) });
  lj(upp + 0.25, 'dinon-oj-1', 0.7); lj(sk, 'prassel-gras-2', 0.55, { langd: 1.2, fade: 0.3 }); lj(sk + 0.2, 'sten-gras-1', 0.35, { langd: 0.9, fade: 0.3 }); lj(fn - 0.02, 'puff-1', 0.5); lj(sv, 'dinon-glad-2', 0.75); T = b; }

// 5. Hon tittar upp mot kanten, åt båda håll
{ const a = T, m = sag(a + 1.6, 'a06'), b = m + 1.15;
  scenen({ a, b, kam: [[a, langs(1)]], r: t => lage([{ z: RZ0, y: BOTTEN }], t), er: t => ({ nick: -10, fot: 0.35 * puls(t, a + 0.95, 0.4) }), br: [[-9, P(0.9, 0.5, 1.6), 0.7], [a + 1.0, P(-1.2, 0.3, 1.3), 0.7], [a + 2.3, P(0.2, 0.6, 2.4), 0.75]],
    ur: t => { UT.forv = 0.3; ORO = R(t, a + 0.3, a + 0.8); UT.ledsen = 0.25 * R(t, a + 0.6, a + 1.2); }, blinkR: [a + 1.05, a + 2.4, m + 0.5] });
  lj(m + 0.25, 'dinon-undrar-1', 0.75); T = b; }

// 6. Försök 1: ett hopp rakt upp. Försök 2: hon tar sats, hakar framtassarna i kanten, bakbenen sparkar mot väggen, och så glider hon ner igen (Sanna 23/12: "improve trying efforts to jump up and climb up", "a bit more distressed look on face")
{ const a = T, h1 = a + 0.95, zk = EH - 1.0, H = [{ z: zk - 0.12, y: BOTTEN }, { t: h1, T: 0.56, z: zk, y: BOTTEN, bage: 0.44, sats: 0.75 }], g0 = h1 + 1.65, g1 = g0 + 0.42, sl = g1 + 1.75, la = sl + 0.55, m = sag(h1 + 0.95, 'a07'), b = Math.max(m, la + 1.9) + 0.2, NZ = zk - 0.1;
  const w = t => mjukk((t - g0) / (g1 - g0)) * (1 - Math.min(1, Math.max(0, (t - sl) / (la - sl))) ** 1.7), slit = t => pl(t, g1 + 0.1, sl, 0.2), kl = t => 0.1 * R(t, g1 + 0.1, g1 + 1.1) + 0.055 * slit(t) * Math.sin(2 * PI * 1.9 * (t - g1));
  scenen({ a, b, kam: [[a, sida(1.1, 0.8, 27, 0.1)], [la + 0.4, [V3(-1.75, 0.85, NZ + 2.15), V3(0, 0.22, NZ + 0.45)]]], r: t => t < g0 - 0.9 ? lage(H, t) : lage([{ z: zk, y: BOTTEN }, { t: g0, T: la - g0, z: NZ, y: BOTTEN, sats: 0.75, bage: 0 }], t < g0 ? t : t < la ? g0 - 1e-3 : t),
    er: t => { const v = w(t), g = t > g0 && t < la; return { huk: g ? -0.6 * R(t, g0, g0 + 0.12) : 0, tip: -1.08 * v + 0.05 * slit(t) * Math.sin(2 * PI * 1.9 * (t - g1) + 0.8), nick: -8 + (g ? 34 * v : 0) + 16 * R(t, la + 0.35, la + 0.9), spark: 1.0 * pl(t, g0 + 0.2, la - 0.1, 0.2), svUpp: 0.3 * v, vift: 0.9 * slit(t), vand: t > la + 0.4 ? 40 : 16, grepp: g ? { z: EH + 0.2 - 0.32 * Math.max(0, (t - sl) / (la - sl)), y: 0.035 + kl(t), w: v, bage: 0.12 * Math.sin(PI * Math.min(1, (t - g0) / (g1 - g0))) } : null }; },
    br: [[-9, P(-0.2, 0.75, 2.6), 0.6], [g0, P(-0.3, 0.9, EH + 2.5), 0.3], [la + 0.1, P(-0.5, 0.5, EH + 0.4), 0.45]], ur: t => { ORO = 0.85; UT.oppen = 0.4 * puls(t, h1, 0.6) + 0.45 * pl(t, sl - 0.1, la + 0.25, 0.1); UT.full = 0.5 * pl(t, h1 - 0.7, h1, 0.2) + 0.6 * pl(t, g0 - 0.6, sl, 0.2); UT.forv = 0.6 * pl(t, sl - 0.05, la + 0.3, 0.12); UT.ledsen = 0.3 * R(t, h1 + 0.7, h1 + 1.0) * (1 - pl(t, g0, la + 0.3, 0.15)) + 0.35 * R(t, la + 0.3, la + 0.7); VAT = 0.35 * R(t, la + 0.3, la + 0.8); }, blinkR: [h1 + 0.9, la + 0.05, la + 0.75],
    ras: [[sl + 0.15, EH, 9], [sl + 0.35, EH, 8]] });
  hoppLjud(H, 'r', 0.8); lj(g0, 'dino-hopp-2', 0.8); lj(g1, 'duns-2', 0.4); for (const x of [0.15, 0.6, 1.05]) lj(g1 + x, 'sten-gras-1', 0.35, { langd: 0.35, fade: 0.15 }); lj(Math.max(m, la) + 0.45, 'dinon-pust-1', 0.5, { langd: 1.1, fade: 0.3 }); lj(sl, 'sten-gras-1', 0.6, { langd: 0.6, fade: 0.2 }); lj(la - 0.02, 'dino-landa-1', 0.9); T = b; }

// 7. Större sats, högre hopp, ner på rumpan
{ const a = T, h = a + 1.35, l = h + 0.7, z = RZ0 + 0.35, H = [{ z, y: BOTTEN }, { t: h, T: 0.7, z: z - 0.15, y: BOTTEN, bage: 0.5, sats: 1.05, tyst: 1 }], m = sag(l + 1.35, 'a08'), b = m + 0.6;
  scenen({ a, b, kam: [[a, ogon(z + 0.35, 2.7, 0.75)], [h + 0.42, sida(z + 0.15, 0.66, 27, -0.15)]], r: H, er: t => ({ tip: -0.62 * R(t, h + 0.42, l + 0.05) - 0.06 * Math.sin(2 * PI * 1.5 * (t - l)) * Math.exp(-4 * Math.max(0, t - l)) * (t > l ? 1 : 0), ner: 0.12 * R(t, l - 0.1, l + 0.1), nick: -6 + 18 * R(t, l, l + 0.3), vand: 28 + 16 * R(t, l + 0.3, l + 0.8), vift: 0 }),
    br: [[-9, P(-0.2, 0.9, 2.3), 0.55], [l + 0.3, KAMMAL, 0.45]], ur: t => { ORO = 0.85 * (1 - R(t, l + 0.75, l + 0.95)); UT.full = 0.5 * pl(t, h - 1.0, h, 0.2); UT.forv = 0.9 * pl(t, h + 0.4, l + 0.75, 0.12); UT.leende = R(t, l + 0.9, l + 1.3); UT.glad = 0.45 * R(t, l + 0.9, l + 1.3); }, blinkR: [l + 0.85], damm: [[l, z - 0.55, BOTTEN, 0.9, 12]] });
  lj(h, 'dino-hopp-2', 0.8); lj(l, 'duns-1', 1.1); lj(l + 0.28, 'dinon-fniss-1', 0.65); T = b; }

// 8. Hon sträcker halsen och ropar. Tyst en stund, sedan ett pip långt bort. 24/12: 0,9 s kortare (bilden stod i 9 s), hon ser sig om åt andra hållet
// medan Malin pratar, och när hon har vänt sig mot pipet klipper bilden närmare (nar): ansiktet lyser upp
let ZR;
{ const a = T, z = RZ0 + 0.2, ro = a + 0.5, m = sag(ro + 1.2, 'a09'), ro2 = m + 0.2, pip = ro2 + 1.4, nar = pip + 0.62, m2 = sag(pip + 0.85, 'a10'), b = m2 + 0.35; ZR = z;
  const rop = t => pl(t, ro - 0.1, ro + 0.9, 0.15) + pl(t, ro2 - 0.1, ro2 + 0.85, 0.15);
  scenen({ a, b, kam: [[a, ogon(z + 0.6, 2.0, 0.6)], [nar, ogon(z + 0.6, 1.35, 0.45)]], r: t => lage([{ z, y: BOTTEN }], t), er: t => ({ nick: -30 * rop(t) - 4 - 6 * R(t, pip + 0.15, pip + 0.5), ner: -0.05 * rop(t) - 0.09 * R(t, pip + 0.15, pip + 0.45) - 0.03 * puls(t, pip + 0.4, 0.3), vand: 14, vift: 0.7 * R(t, pip + 0.3, pip + 0.7), sned: 9 * pl(t, ro2 + 1.1, pip + 0.25, 0.25) }), br: [[-9, P(-0.6, 1.1, 5), 0.35], [ro + 0.95, P(-0.6, 1.3, -5), 0.3], [m - 0.3, P(-0.6, 1.1, 5), 0.35], [ro2 + 1.05, KAMMAL, 0.25], [pip + 0.15, P(-3.5, 0.8, 6), 0.75]],   /* snett mot kameran: i närbilden syns ett öga hela klippet (format/dinoland.md) */
    ur: t => { ORO = 0.8 * (1 - R(t, pip + 0.1, pip + 0.3)); UT.oppen = 0.95 * rop(t); UT.forv = 0.45 * R(t, pip + 0.1, pip + 0.3); UT.leende = R(t, pip + 0.9, pip + 1.3); }, blinkR: [m - 0.4, pip + 0.75] });
  lj(ro, 'dinon-rop-1', 1.0); lj(ro + 0.42, 'dinon-rop-1', 0.12); lj(ro2, 'dinon-rop-2', 1.0); lj(ro2 + 0.42, 'dinon-rop-2', 0.12); lj(pip, 'pip-dino-2', 0.3); T = b; }

// 9. Lilla dinon går in, ser ett rosa huvud i gräset, hoppar till, går fram till kanten och kikar ner
const LZK = EH + 0.62;   // där hon står vid kanten
{ const a = T, zm = LZK + 1.05, s = a + 2.6, H = [{ z: zm, rot: PI }, { t: s, T: 0.38, z: zm, rot: PI, bage: 0.17, sats: 0.12, vikt: 0.7 }], zf = ga([[a - 0.6, s - 0.2, LZK + 3.7, zm], [s + 0.9, s + 2.4, zm, LZK]]); sag(a + 0.95, 'a11'); const b = s + 3.7, ki = s + 2.55, hop = t => t > s - 0.13 && t < s + 0.9;
  scenen({ a, b, kam: [[a, ogon(1.75, 3.5, 0.85)], [ki + 0.05, ogon(EH - 0.1, 2.1, 0.7)]], r: t => lage([{ z: ZR + 0.4, y: BOTTEN }], t), l: t => hop(t) ? lage(H, t) : { ...lage([{ z: zf(t), rot: PI }], t) }, er: t => ({ vift: 0.8, nick: -6, vand: 10 }), el: t => ({ ga: hop(t) ? null : zf, per: 0.4, nick: 30 * R(t, ki, ki + 0.5), vift: 0.4 * R(t, s, s + 0.2), tip: 0.1 * R(t, ki, ki + 0.5), vand: 0 }),
    br: [[-9, PÅ.l, 0.75]], bl: [[-9, P(-0.4, 1.0, -3), 0.3], [s - 0.2, PÅ.r, 0.75]], ur: t => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.75 * pl(t, s - 0.05, s + 0.8, 0.12); }, blinkL: [s + 0.95, ki + 0.6], blinkR: [a + 1.2, s + 1.4] });
  hoppLjud(H, 'l', 0.7); stegLjud(zf, a, ki, 0.4); lj(a + 0.1, 'pip-dino-1', 0.55); lj(s + 0.02, 'lilla-oj-1', 0.8); lj(ki + 0.45, 'lilla-undrar-1', 0.7); T = b; }

// 10. De ser på varandra. Malin frågar lilla dinon, som piper och nickar
const RZ1 = 0.05;
{ const a = T, m = sag(a + 0.7, 'a12'), kl = m - 1.75, b = m + 1.7, MOT = t => R(t, a + 0.85, a + 1.35) * (1 - R(t, m + 1.15, m + 1.6));   // båda vänder ansiktet mot tittaren när Malin frågar (Sanna 27/12: "turn to look at camera")
  scenen({ a, b, kam: [[a, sida(1.15, 1.02, 30, 0.2)], [kl, ogon(LZK - 0.55, 1.5, 1.0, 0.1)]], r: t => lage([{ z: RZ1, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er: t => ({ vand: 16 + 32 * MOT(t), nick: -6 + 4 * MOT(t) }), el: t => ({ vand: 56 * MOT(t), nick: 16 * (puls(t, m + 0.35, 0.38) + puls(t, m + 0.8, 0.38)), vift: 0.8 * R(t, m + 0.2, m + 0.5) }),
    br: [[-9, PÅ.l, 0.8], [a + 0.85, KAMMAL, 0.6], [m + 1.1, PÅ.l, 0.6]], bl: [[-9, PÅ.r, 0.75], [a + 0.85, KAMMAL, 0.6], [m + 1.15, PÅ.r, 0.5]], ur: () => { UT.ledsen = 0.2; }, ul: t => { UTL.leende = 1; UTL.glad = t > m + 0.3 && t < m + 1.3 ? 1 : 0; UTL.oppen = 0.5 * puls(t, m + 0.25, 0.5); }, blinkL: [a + 1.4, kl + 0.7], blinkR: [a + 0.9] });
  lj(m + 0.25, 'pip-dino-3', 0.75); T = b; }

// 11. Nos mot nos, båda fnissar. 12. Längre når de inte
const NOS_R = 1.01;   // rosa dinons plats så att nosarna precis möts (justeras i nosKoll)
{ const a = T, mo = a + 1.25, m = sag(mo + 1.5, 'a13'), c = m + 0.5, dra = c + 0.4, slapp = dra + 1.15, m2 = sag(slapp + 0.35, 'a14'), b = m2 + 0.4;
  const na = t => R(t, a + 0.35, mo) * (1 - 0.5 * pl(t, mo + 0.35, mo + 1.3, 0.25)), na2 = t => 0.75 + 0.25 * pl(t, dra, slapp, 0.3) - 0.75 * R(t, slapp + 0.1, slapp + 0.7);
  const er = t => { const w = t < c ? na(t) : na2(t); return { nick: -34 * w, ner: -0.1 * w, huk: 0.12 * puls(t, mo, 0.35), tip: -0.12 * w, vand: 6, vift: 0.8 * pl(t, mo, c, 0.2) }; }, el = t => { const w = t < c ? na(t) : na2(t); return { nick: 46 * w, tip: 0.24 * w, huk: 0.4 * w + 0.12 * puls(t, mo, 0.35), fram: 0.1 * w, vift: 0.8 * pl(t, mo, c, 0.2) }; };
  scenen({ a, b, kam: [[a, ogon(1.45, 1.75, 0.55)], [c, sida(1.2, 1.0, 30, 0.2)]], r: t => lage([{ z: NOS_R, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er, el, br: [[-9, PÅ.l, 0.5]], bl: [[-9, PÅ.r, 0.4]],
    ur: t => { UT.glad = t > mo - 0.05 && t < c ? 1 : 0; UT.leende = t < c ? 1 : 0; UT.full = 0.5 * pl(t, dra, slapp, 0.2); UT.ledsen = 0.6 * R(t, slapp + 0.3, slapp + 0.7); }, ul: t => { UTL.glad = t > mo - 0.05 && t < c ? 1 : 0; UTL.leende = t < c ? 1 : 0; UTL.full = 0.5 * pl(t, dra, slapp, 0.2); UTL.bryn = R(t, slapp + 0.3, slapp + 0.7); } });
  lj(mo, 'pop-4', 0.35); lj(mo + 0.25, 'dinon-fniss-2', 0.6); lj(mo + 0.55, 'lilla-fniss-1', 0.6); lj(dra + 0.1, 'dinon-pust-1', 0.6, { langd: 1.0, fade: 0.3 }); T = b; }

// 13. Närbild: rosa dinon sjunker ihop, blanka ögon. Lilla dinon hänger också med huvudet
{ const a = T, m = sag(a + 2.0, 'a15'), c = m + 0.5, b = c + 2.0;
  scenen({ a, b, kam: [[a, [V3(-1.9, 0.75, 2.35), V3(-0.02, 0.0, RZ1 + 0.6)]], [c, ogon(1.62, 2.0, 0.72, 0.05)]], r: t => lage([{ z: RZ1, y: BOTTEN }], t), l: t => lage([{ z: LZK, rot: PI }], t), er: t => ({ nick: -8 + 30 * R(t, a + 0.4, a + 1.5), huk: 0.5 * R(t, a + 0.4, a + 1.5), ner: 0.0, vand: t < c ? 40 : 14 }), el: t => ({ nick: 26 * R(t, a + 0.8, c + 0.9), huk: 0.2 }),
    br: [[-9, PÅ.l, 0.5], [a + 0.5, P(-0.9, -0.7, 2.2), 0.45]], bl: [[-9, PÅ.r, 0.6]], ur: t => { UT.ledsen = R(t, a + 0.4, a + 1.0); VAT = R(t, a + 1.0, a + 1.8); }, ul: t => { UTL.ledsen = R(t, a + 0.5, a + 1.2); UTL.bryn = R(t, a + 0.5, a + 1.2); UTL.vata = 0.6 * R(t, c, c + 0.5); }, blinkR: [a + 1.6, m - 0.5], blinkL: [c + 1.0] });
  lj(a + 0.75, 'dinon-ledsen-1', 0.75); lj(c + 0.45, 'lilla-ledsen-1', 0.7); T = b; }

// 14. Lilla dinon får en idé: hoppar runt, går ur bild och kommer tillbaka med röda druvor i munnen (Sanna 23/12 och 25/12). Hon slänger ner den, rosa dinon fångar den. 15. Tuggar, glad, tittar upp igen
let FRUKT_;
{ const a = T, LZF = LZK + 0.55, UTE = 5.7, ser = a + 0.5, hv = a + 1.35, g0 = hv + 0.55, g1 = g0 + 1.75, h0 = g1 + 0.5, h1 = h0 + 1.95, pu = h1 + 1.0, fa = pu + 0.8, RF = 0.35, PER = 0.4, m = sag(h0 + 1.0, 'a16'), c = fa + 1.35, sv = c + 2.6, m2 = sag(sv - 0.9, 'a17'), b = m2 + 0.45, men = m2 - 1.5; FRUKT_ = { a, pu, fa };
  const HV = [{ z: LZF, rot: PI }, { t: hv, T: 0.42, z: LZF + 0.1, rot: 0, bage: 0.2, sats: 0.3, vikt: 0.6 }], zU = ga([[g0, g1, LZF + 0.1, UTE]]), zH = ga([[h0, h1, UTE, LZF]]), gU = t => t > g0 - 0.02 && t < h0 - 0.3, gH = t => t >= h0 - 0.3 && t < h1 + 0.1;
  scenen({ a, b, kam: [[a, ogon(1.6, 2.9, 0.75)], [c, ogon(RF + 0.62, 1.45, 0.3, 0.45)]], r: t => lage([{ z: RF, y: BOTTEN }], t), l: t => gU(t) ? lage([{ z: zU(t), rot: 0 }], t) : t >= h0 - 0.3 ? lage([{ z: zH(t), rot: PI }], t) : lage(HV, t),
    er: t => ({ nick: t < fa ? 14 * (1 - R(t, ser + 0.2, ser + 0.6)) - 12 * R(t, pu, fa) : -16 * (1 - R(t, fa, fa + 0.3)) + 4 * Math.max(0, Math.sin(2 * PI * 1.35 * (t - c))) * pl(t, c, sv - 0.6, 0.3), ner: -0.09 * pl(t, pu + 0.1, fa + 0.3, 0.3) - 0.13 * pl(t, g1 - 0.45, h0 + 0.7, 0.3), sned: 12 * pl(t, g1 - 0.5, h0 + 0.5, 0.3), vand: t > c ? 44 : 12, vift: 0.6 * pl(t, h0 + 0.6, pu, 0.3) + R(t, fa, fa + 0.3) * (1 - R(t, men, men + 0.4)) }),
    el: t => { const w = R(t, h1 + 0.2, pu - 0.15) * (1 - R(t, pu, pu + 0.4)), p = pl(t, pu - 0.14, pu + 0.3, 0.14); return { ga: gU(t) ? zU : gH(t) ? zH : null, per: PER, nick: 30 * w - 22 * p, tip: 0.12 * w, huk: 0.4 * w, vift: 0.8 * R(t, ser + 0.1, ser + 0.4) }; },
    br: [[-9, P(-0.9, -0.7, 2.2), 0.4], [ser + 0.1, PÅ.l, 0.55], [g1 - 0.4, P(-0.5, 0.75, 4.5), 0.5], [h0 + 0.5, PÅ.l, 0.6], [pu, t => fruktP(Math.min(t, fa - 0.2)) ?? OG.l, 0.6], [fa + 0.3, PÅ.l, 0.5], [c, KAMMAL, 0.35], [men, P(-0.3, 0.8, 2.4), 0.7]], bl: [[-9, PÅ.r, 0.5], [ser - 0.1, KAMMAL, 0.4], [hv - 0.05, PÅ.r, 0], [h0 - 0.3, PÅ.r, 0.4], [pu + 0.35, PÅ.r, 0.65]],
    ur: t => { const tu = pl(t, c + 0.05, sv - 0.75, 0.15) * Math.max(0, Math.sin(2 * PI * 1.35 * (t - c))) ** 1.5; UT.ledsen = 1 - 0.2 * R(t, ser + 0.2, ser + 0.6) - 0.8 * R(t, h0 + 0.5, h0 + 0.8); VAT = 0.8 * (1 - R(t, ser + 0.4, h0 + 0.9)); ORO = 0.7 * (1 - R(t, h0 + 0.5, h0 + 0.8)); UT.oppen = Math.max(0.9 * pl(t, fa - 0.4, fa + 0.08, 0.12), 0.45 * tu); window.BAR = t > fa && t < fa + 1.3 ? 1 : 0; UT.full = R(t, fa + 0.05, fa + 0.3) * (1 - R(t, sv - 0.7, sv - 0.3)); UT.glad = t > fa + 0.2 && t < men ? 1 : 0; UT.leende = Math.max(R(t, h0 + 0.6, h0 + 0.9) * (1 - R(t, men, men + 0.2)), UT.glad); },
    ul: t => { UTL.ledsen = UTL.bryn = 1 - R(t, ser, ser + 0.4); UTL.vata = 0.6 * (1 - R(t, ser, ser + 0.4)); UTL.oppen = 0.5 * pl(t, ser + 0.05, ser + 0.55, 0.12) + 0.5 * pl(t, pu, pu + 0.4, 0.1); BARL = t > g1 && t < pu ? 1 : 0; UTL.glad = t > fa + 0.1 ? 1 : 0; UTL.leende = R(t, ser + 0.4, ser + 0.7); }, saft: [fa + 0.05]   /* inte i närbilden: röda droppar i det rosa ansiktet såg ut som skrapsår */, blinkR: [g1 + 0.1, men + 0.35], blinkL: [h1 + 0.1] });
  lj(ser, 'lilla-oj-1', 0.6); hoppLjud(HV, 'l', 0.7); stegLjud(zU, g0, g1, PER); stegLjud(zH, h0, h1, PER); lj(g1 - 0.45, 'prassel-buske-1', 0.8, { langd: 1.1, fade: 0.3 }); lj(g1 + 0.35, 'dinon-undrar-1', 0.55); lj(pu, 'frukt-kast-1', 0.8); lj(fa, 'bett-saftigt-1', 0.9); lj(fa + 0.02, 'plopp-1', 0.4); lj(c + 0.05, 'mums-5', 0.8); lj(c + 1.0, 'mums-6', 0.8, { langd: 0.65, fade: 0.15 }); T = b; }

// ================= Akt 2 =================
// kritan ritar en stock i luften (LYFT m upp), den faller med en duns; lilla dinon puttar ner den. Inga siffror och ingen gul kant när Malin räknar (Sanna 25/12: "ta bort counting animatio here")
const RITKAM = [ogon(1.55, 3.4, 1.0), ogon(1.9, 3.5, 1.03), ogon(2.15, 3.9, 1.12)];   // kameran när stock i ritas, och i hoppet före
const LYFT = [1.5, 1.45, 1.2] /* över lilla dinons huvud */, STK = [], LSTA = i => LZ[i] + RAD[i] + [0.87, 0.93, 0.98][i];
function ritStock(i, a, rit) { const T_ = { in: [a, a + 0.55], rit: [a + 0.7, a + 0.7 + rit] }; T_.vanta = [T_.rit[1] + 0.15, T_.rit[1] + 0.7]; const f0 = T_.rit[1] + 0.35; T_.ut = [f0 + 0.35, f0 + 1.2];
  STK[i] = { T: T_, fyll: [f0, f0 + 0.55], fall: [f0 + 0.7, f0 + 1.13], duns: f0 + 1.13, putt: 1e9 }; lj(T_.rit[0], `krita-ritar-${i + 1}`, 1.2, { langd: rit + 0.3, loop: true, fade: 0.4 }); lj(f0, `tindra-${i + 1}`, 0.7); lj(STK[i].duns - 0.03, ['stam-duns-1', 'stam-duns-2', 'duns-2'][i], [0.9, 1.1, 1.2][i]); if (i === 2) lj(STK[i].duns - 0.03, 'stam-duns-2', 0.8); return STK[i]; }
const puttLjud = (i, p) => { const Q = RULL[i]; lj(p + 0.03, 'tra-knarr-1', 0.35, { langd: 0.5, fade: 0.2 }); lj(p + 0.05, 'rull-1', [0.5, 0.65, 0.85][i], { langd: Q.over + 0.35, fade: 0.25 }); lj(p + Q.duns - 0.03, ['stam-duns-1', 'stam-duns-2', 'stam-duns-2'][i], [1.0, 1.15, 1.2][i]); if (i) lj(p + Q.duns - 0.03, 'duns-1', [0, 0.6, 1.1][i]); lj(p + Q.duns + 0.05, 'rull-1', 0.35, { langd: Math.max(0.3, Q.T - Q.duns), fade: 0.3 }); };
const PEN = t => { let i = 2; while (i && !(STK[i] && t >= STK[i].T.in[0] - 0.5)) i--; return V3(-0.4, RAD[i] + LYFT[i] * (1 - Math.min(1, Math.max(0, (t - STK[i].fall[0]) / 0.43)) ** 2), LZ[i]); };
const PUTTEL = (t, p, hojd) => { const w = R(t, p - 0.75, p - 0.3), f = R(t, p - 0.14, p + 0.08), ut = 1 - R(t, p + 0.35, p + 0.95), n = [66, 44, 18][hojd]; return { nick: n * w * ut, tip: [0.3, 0.2, 0.08][hojd] * w * ut, huk: (0.8 * w * (1 - f) + 0.2 * f) * ut, fram: (-0.1 * w + 0.27 * f) * ut }; };
const RSTA = [[RZ1 - 0.75, BOTTEN], [ZS[0] - 0.25, TOPP[0]], [ZS[1] - 0.12, TOPP[1]]];   // rosa dinons plats: botten (bakåt, så att stocken får plats), på den lilla, på den större

for (let i = 0; i < 3; i++) {
  // kritan ritar stocken
  const a = T, S = ritStock(i, a + 0.35, [2.6, 2.1, 2.6][i]), ll = LSTA(i), m0 = i ? null : sag(S.T.rit[0] + 0.35, 'b01'), ord = S.duns + 0.75, m1 = sag(ord, ['b02', 'b05', 'b07'][i]), [rz, ry] = RSTA[i]; S.ord = ord + [0.05, 0.55, 0.55][i]; let b = m1 + 0.5;
  const en = t => i ? 1 - R(t, a, a + 0.5) : 0;   // stock 2 och 3 ritas i samma tagning som hoppet före (Sanna 25/12, 2:06: "abrupt cur please polish"): ingen ny kamera, ställningen och blicken glider över
  const HL = [{ z: ll, rot: PI }, { t: S.duns + 0.03, T: 0.34, z: ll + 0.12, rot: PI, bage: 0.13, sats: 0.05, vikt: 0.6 }], HR = [{ z: rz, y: ry }].concat(i === 2 ? [{ t: S.duns + 0.06, T: 0.34, z: rz, y: ry, bage: 0.12, sats: 0.05, vikt: 0.5 }] : []);
  scenen({ a, b, kam: [[a, RITKAM[i]]], r: HR, l: HL, er: t => ({ vand: 14, nick: -6 - 4 * en(t), vift: 0.5 + 0.5 * en(t) }), el: t => ({ nick: -6 + 14 * en(t), vift: 0.8 * en(t) + 0.6 * R(t, S.duns + 0.6, S.duns + 0.9) }), br: [...(i ? [[-9, P(-0.3, 0.5, 2.4), i === 1 ? 0.6 : 0.3], [a + 0.1, PÅ.l, 0.5]] : [[-9, PÅ.l, 0.5]]), [S.T.rit[0] - 0.2, PEN, 0.6], [S.duns + 1.2, PÅ.l, 0.6]], bl: [[-9, PÅ.r, i ? 0.65 : 0.4], [S.T.in[0] + 0.2, PEN, 0.6], [S.duns + 0.4, P(-0.4, RAD[i], LZ[i]), 0.55]],
    ur: t => { UT.oppen = 0.5 * pl(t, S.duns, S.duns + 0.5, 0.1); UT.glad = i === 2 && t < a + 0.2 ? 1 : i ? 0.45 * (1 - en(t)) : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.glad = i && t < a + 0.35 ? 1 : 0; UTL.oppen = 0.65 * pl(t, S.duns, S.duns + 0.6, 0.1); }, blinkL: [a + 1.6, S.fyll[0] + 0.1, S.duns + 1.0], blinkR: [a + 2.4], damm: [[S.duns, LZ[i], 0, [0.6, 0.85, 1.3][i], [8, 11, 16][i]]] });
  if (!i) lj(S.duns + 0.12, 'lilla-oj-1', 0.45); T = b;

  if (i === 0) {   // idén: stocken – gropen – stocken, huvudet upp, svansen viftar
    const a = T, id = a + 2.4, m = sag(id + 0.9, 'b03'), b = m + 0.4; scenen({ a, b, kam: [[a, ogon(LZ[0] + 0.55, 2.1, 0.8, 0.12)]], r: t => lage([{ z: rz, y: ry }], t), l: t => lage([{ z: ll + 0.12, rot: PI }], t), er: () => ({}), el: t => ({ nick: 10 * (1 - R(t, id - 0.1, id + 0.2)) - 12 * pl(t, id, id + 0.8, 0.2), vift: 1.1 * R(t, id, id + 0.3), huk: -0.0 }),
      br: [[-9, PÅ.l, 0.6]], bl: [[-9, P(-0.5, 0.17, LZ[0]), 0.7], [a + 0.75, P(-0.4, -0.4, 0.6), 0.7], [a + 1.5, P(-0.5, 0.17, LZ[0]), 0.7], [id, KAMMAL, 0.4]], ul: t => { UTL.oppen = 0.5 * pl(t, id, id + 0.5, 0.12); UTL.leende = R(t, id, id + 0.3); UTL.glad = t > id + 0.5 ? 1 : 0; }, blinkL: [a + 0.8, a + 1.55] });
    lj(id, 'lilla-glad-1', 0.8); T = b; }

  if (i === 2) {   // jättestocken rör sig inte
    const a = T, p = a + 1.1, m = sag(p + 2.45, 'b08'), b = m + 0.35, z = ll + 0.05; scenen({ a, b, kam: [[a, ogon(LZ[2] + 0.75, 2.5, 0.85, 0.14)]], r: t => lage([{ z: rz - 0.6, y: ry }], t) /* utanför bild */, l: t => lage([{ z, rot: PI }], t), er: () => ({}),
      el: t => { const w = R(t, p - 0.7, p - 0.25), f = R(t, p - 0.1, p + 0.1), ut = 1 - R(t, p + 1.5, p + 1.9), fl = pl(t, p + 1.8, m + 0.2, 0.3); return { krats: pl(t, p + 0.1, p + 1.45, 0.15), nick: (20 * w) * ut + 14 * fl, tip: 0.1 * w * ut, huk: (0.7 * w * (1 - 0.6 * f)) * ut + 0.25 * fl * (1 + Math.sin(2 * PI * 1.3 * t)), fram: (-0.08 * w + 0.2 * f + 0.015 * f * Math.sin(2 * PI * 5 * t)) * ut }; },
      br: [[-9, PÅ.l, 0.6]], bl: [[-9, P(-0.4, 0.5, LZ[2]), 0.4], [p + 2.2, KAMMAL, 0.35]], ul: t => { UTL.full = 0.9 * pl(t, p - 0.2, p + 1.5, 0.15); UTL.knip = t > p && t < p + 1.4 ? 1 : 0; UTL.oppen = 0.45 * pl(t, p + 1.7, m, 0.2) * (0.6 + 0.4 * Math.sin(2 * PI * 1.3 * t)); UTL.bryn = R(t, p + 1.6, p + 1.9); }, vick: [p, p + 1.45], blinkL: [m - 0.7] });
    lj(p, 'tra-knarr-2', 0.7); lj(p + 0.12, 'prassel-gras-2', 0.5, { langd: 1.3, fade: 0.2 }); lj(p + 0.55, 'tra-knarr-1', 0.5); lj(p + 1.55, 'pip-dino-trott-1', 0.8, { langd: 0.9, fade: 0.25 }); T = b; }

  // putten: stocken rullar över kanten, dunsar i botten och rullar på plats. Malin är tyst
  { const a = T, z0 = ll + (i ? 0.12 : 0.12), fart = i === 2; let p, H, kam_, back = null, PER_B = null;
    if (fart) { const zb = ll + 1.6; p = a + 3.75; back = ga([[a + 0.35, a + 2.15, ll, zb], [a + 2.95, p, zb, ll - 0.02]]); PER_B = t => t < a + 2.5 ? 0.42 : 0.3; H = t => lage([{ z: back(t), rot: PI }], t); stegLjud(back, a, a + 2.4, 0.42); stegLjud(back, a + 2.9, p, 0.3, 0.55); }
    else { p = a + 1.05; H = [{ z: ll + [0.34, 0.25][i], rot: PI }]; }
    S.putt = p; const vila_ = p + RULL[i].T, ko = fart ? p + 0.42 : a, hoppA = vila_ + 0.9;
    kam_ = fart ? [[a, ogon(2.45, 5.3, 1.08)], [ko, sida(1.95, 1.12, 32, 0.12)]] : [[a, sida([1.75, 1.8][i], [1.1, 1.12][i], 32, 0.12)]];
    const HR = i ? [{ z: rz, y: ry }, { t: a + (fart ? 0.75 : 0.3), T: 0.36, z: ZS[0] - 0.85, y: BOTTEN, bage: 0.15, vikt: 0.5 }] : [{ z: rz, y: ry }]; HR.push({ t: p + RULL[i].duns + 0.07, T: 0.3, z: HR.at(-1).z - 0.25, y: BOTTEN, bage: [0.11, 0.16, 0.22][i], sats: 0.05, vikt: 0.7 });   // rosa dinon gör plats, och rycker till när stocken landar
    if (i) hoppLjud(HR, 'r', 0.5); if (i === 1) lj(p + RULL[i].duns + 0.12, 'dinon-oj-1', 0.6);
    let b = vila_ + (fart ? 0.9 : 0.75); if (fart) b = sag(p + RULL[i].duns + 0.95, 'b09') + 0.4;
    scenen({ a, b, kam: kam_, r: HR, l: H, er: t => { const ser = pl(t, p + 0.2, p + RULL[i].duns + 0.05, 0.15); return { vand: 12, nick: -4 - 12 * ser, tip: -0.07 * ser, huk: 0.4 * ser, sned: 12 * pl(t, vila_ + 0.15, vila_ + 1.0, 0.2), vift: 0.9 * R(t, vila_, vila_ + 0.3) }; }, el: t => { const E = PUTTEL(t, p, i); if (fart) { const w = R(t, p - 0.2, p), sa = pl(t, a + 2.25, a + 3.05, 0.25); return { ga: back, per: PER_B(t), huk: 0.55 * sa * (0.85 + 0.15 * Math.sin(2 * PI * 2.4 * t)), nick: 22 * w * (1 - R(t, p + 0.4, p + 0.9)), fram: 0.2 * R(t, p - 0.1, p + 0.08) * (1 - R(t, p + 0.4, p + 0.9)), vift: 0.9 * R(t, p + 0.9, p + 1.3) }; } return { ...E, vift: 0.9 * R(t, p + 0.9, p + 1.3) }; },
      br: [[-9, t => stockP(i, t), 0.55], [vila_ + 0.4, PÅ.l, 0.6]], bl: [[-9, P(-0.4, RAD[i], LZ[i]), fart ? 0.4 : 0.3], [p + 0.3, t => stockP(i, t), 0.55]], ur: t => { UT.forv = 0.9 * pl(t, p + 0.25, p + RULL[i].duns + 0.45, 0.12); UT.glad = t > vila_ + 0.1 ? 1 : 0; UT.leende = UT.glad; }, ul: t => { UTL.full = 0.6 * pl(t, p - 0.7, p + 0.3, 0.15); UTL.oppen = 0.6 * pl(t, p + 0.45, vila_, 0.15); UTL.glad = t > vila_ + 0.15 ? 1 : 0; UTL.leende = 1; }, blinkR: [a + 0.6, p + RULL[i].duns + 0.5], damm: [[p + RULL[i].duns, rullLage(i, RULL[i].duns)[0], BOTTEN, [0.6, 0.9, 1.3][i], [8, 12, 16][i]], ...(fart ? [[a + 3.05, ll + 1.9, 0, 0.45, 6], [a + 3.4, ll + 1.3, 0, 0.4, 5]] : [])] });
    puttLjud(i, p); if (fart) lj(vila_ + 0.05, 'lilla-glad-2', 0.0001); T = b; }

  if (i < 2) {   // rosa dinon hoppar upp på stocken: mer och mer av henne syns i ögonhöjd
    const a = T, h = a + 1.0, [nz, ny] = RSTA[i + 1], H = [i ? { z: ZS[0] - 0.85, y: BOTTEN } : { z: rz, y: ry }, { t: h, T: 0.5, z: nz, y: ny, bage: 0.26, sats: 0.75 }], m = sag(h + 1.35, ['b04', 'b06'][i]), b = m + 0.45, zl = z0 => z0;
    scenen({ a, b, kam: [[a, RITKAM[i + 1]]] /* samma bild som när nästa stock ritas direkt efter */, r: H, l: t => lage([{ z: LSTA(i + 1), rot: PI }], t), er: t => ({ vand: 14, vift: R(t, h + 0.6, h + 0.9), nick: -4 - 6 * R(t, h + 0.6, h + 1) }), el: t => ({ vift: 0.8, nick: 8 }), br: [[-9, P(-0.6, 0.7, 6), 0.4], [h + 0.6, PÅ.l, 0.6], [m - 1.1, P(-0.3, 0.5, 2.4), i ? 0.3 : 0.6]], bl: [[-9, PÅ.r, 0.65]],
      ur: t => { UT.oppen = 0.4 * puls(t, h, 0.55); UT.full = 0.4 * pl(t, h - 0.7, h, 0.2); UT.glad = t > h + 0.5 && t < m - (i ? -9 : 1.0) ? 1 : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.glad = t > h + 0.55 ? 1 : 0; }, blinkL: [a + 0.5] });
    hoppLjud(H, 'r', 0.8); lj(h + 0.75, i ? 'dinon-glad-2' : 'dinon-glad-1', 0.6, { langd: 0.6, fade: 0.2 }); T = b; } }

// Rosa dinon hoppar upp på jättestocken och sedan ut i gräset
const RUT = EH + 0.95, LUT = RUT + 2.35;
{ const a = T, h1 = a + 1.35, h2 = h1 + 1.35, H = [{ z: RSTA[2][0], y: RSTA[2][1] }, { t: h1, T: 0.5, z: ZS[2] - 0.05, y: TOPP[2], bage: 0.24, sats: 0.75 }, { t: h2, T: 0.56, z: RUT, y: 0, bage: 0.42, sats: 0.6 }], m = sag(h2 + 1.2, 'b10'), b = m + 0.4, lu = LUT + 0.15, HL = [{ z: lu, rot: PI }, { t: h2 + 0.85, T: 0.36, z: lu, rot: PI, bage: 0.17, sats: 0.25, vikt: 0.6 }, { t: h2 + 1.5, T: 0.34, z: lu, rot: PI, bage: 0.13, sats: 0.2, vikt: 0.6 }];
  scenen({ a, b, kam: [[a, ogon(1.3, 2.7, 0.78)], [h1 + 0.72, ogon(2.75, 4.05, 1.05)]], r: H, l: HL, er: t => ({ vand: 14, vift: R(t, h2 + 0.7, h2 + 1) }), el: t => ({ vift: 0.9 }), br: [[-9, P(-0.6, 0.9, 7), 0.45], [h2 + 0.6, PÅ.l, 0.55]], bl: [[-9, PÅ.r, 0.65]], ur: t => { UT.full = 0.4 * pl(t, h1 - 0.7, h1, 0.2) + 0.4 * pl(t, h2 - 0.55, h2, 0.2); UT.oppen = 0.4 * puls(t, h2, 0.6); UT.glad = t > h2 + 0.55 ? 1 : 0; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.4 * puls(t, h2 + 0.1, 0.5); UTL.glad = t > h2 + 0.65 ? 1 : 0; }, damm: [[h2 + 0.56, RUT, 0, 0.7, 9]], blinkL: [a + 0.7], blinkR: [h1 + 0.75] });
  hoppLjud(H, 'r', 0.9); hoppLjud(HL, 'l', 0.5); lj(h2 + 0.58, 'dinon-glad-1', 0.7, { langd: 0.6, fade: 0.2 }); T = b; }

// Nos mot nos, nu lätt. Glada skutt. Båda ser upp mot kritan
const NOS_G = 1.98;   // avståndet mellan dem när nosarna möts på marken
let KRITA2;
{ const a = T, mo = a + 1.0, m = sag(mo + 1.45, 'b11'), sk = m + 0.15, kr = sk + 0.9, m2 = sag(kr + 1.1, 'b12'), b = m2 + 0.5, rz = RUT, lz = RUT + NOS_G, w = t => R(t, a + 0.3, mo) * (1 - R(t, mo + 0.9, mo + 1.4)); KRITA2 = [kr - 0.2, b, kr + 0.4];
  const HR = [{ z: rz }, { t: sk, T: 0.42, z: rz, bage: 0.24, sats: 0.3, vikt: 0.7 }], HL = [{ z: lz, rot: PI }, { t: sk + 0.18, T: 0.38, z: lz, rot: PI, bage: 0.2, sats: 0.3, vikt: 0.7 }, { t: sk + 0.8, T: 0.36, z: lz, rot: PI, bage: 0.16, sats: 0.25, vikt: 0.6 }];
  scenen({ a, b, kam: [[a, ogon(rz + NOS_G / 2, 2.1, 0.95, 0.12)], [sk - 0.1, ogon(rz + NOS_G / 2, 3.3, 1.15, 0.2)]], r: HR, l: HL, er: t => ({ nick: -2 + 24 * w(t), tip: 0.08 * w(t), huk: 0.12 * puls(t, mo, 0.35), vand: 10 - 6 * w(t), vift: 0.9 }), el: t => ({ nick: -12 * w(t), fram: 0.14 * w(t), huk: 0.12 * puls(t, mo, 0.35), tip: -0.03 * w(t), vift: 0.9 }), br: [[-9, PÅ.l, 0.4], [kr, P(-1.2, 2.5, rz + 1.6), 0.42]], bl: [[-9, PÅ.r, 0.4], [kr, P(-1.2, 2.5, rz + 1.3), 0.6]],
    ur: t => { UT.glad = t > mo - 0.05 && t < kr ? 1 : 0.45; UT.leende = 1; }, ul: t => { UTL.glad = t > mo - 0.05 && t < kr ? 1 : 0; UTL.leende = 1; }, blinkL: [kr + 0.9], blinkR: [kr + 1.2] });
  hoppLjud(HR, 'r', 0.7); hoppLjud(HL, 'l', 0.7); lj(mo, 'pop-4', 0.35); lj(mo + 0.2, 'dinon-fniss-1', 0.55); lj(mo + 0.45, 'lilla-fniss-1', 0.55); lj(kr - 0.1, 'swoosh-2', 0.3); lj(kr + 0.45, 'tindra-1', 0.4); T = b; }

// ================= Akt 3 =================
// Lilla dinon kikar ner i gropen. Rosa dinon står bredvid, på andra sidan gropen, med ansiktet mot oss
const RSID = { z: EH - 1.55, x: 2.35, rot: -1.45 };
{ const a = T, m = sag(a + 0.8, 'c01'), b = m + 1.4, HL = [{ z: LZK, rot: PI }, { t: m + 0.3, T: 0.32, z: LZK, rot: PI, bage: 0.12, sats: 0.2, vikt: 0.6 }, { t: m + 0.78, T: 0.32, z: LZK, rot: PI, bage: 0.12, sats: 0.12, vikt: 0.6 }]; hoppLjud(HL, 'l', 0.6); scenen({ a, b, kam: [[a, sida(1.35, 1.2, 27, 0.45)]], r: t => lage([RSID], t), l: HL, er: () => ({ vand: 38 }), el: t => ({ nick: 34 * pl(t, a + 0.2, m + 0.2, 0.5) - 6 * R(t, m + 0.2, m + 0.5), tip: 0.12 * pl(t, a + 0.2, m + 0.2, 0.5), vift: 1.2 }), br: [[-9, PÅ.l, 0.55]], bl: [[-9, P(-0.4, -0.5, 0.9), 0.5], [m + 0.2, PÅ.r, 0.35]],
    ur: () => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.5 * puls(t, m + 0.35, 0.5); UTL.glad = t > m + 0.4 ? 1 : 0; }, blinkL: [a + 1.4], blinkR: [a + 0.8, m] });
  lj(m + 0.35, 'pip-dino-3', 0.8); T = b; }

// Tre hopp ner på stockarna, borta. Bara svansspetsen syns. Tittut!
{ const a = T, h = a + 0.65, H = [{ z: LZK, rot: PI }, { t: h, T: 0.46, z: ZS[2] + 0.02, y: TOPP[2], rot: PI, bage: 0.24, sats: 0.6 }, { t: h + 0.88, T: 0.42, z: ZS[1], y: TOPP[1], rot: PI, bage: 0.18, sats: 0.35 }, { t: h + 1.72, T: 0.44, z: ZS[0] - 0.85, y: BOTTEN, rot: PI, bage: 0.16, sats: 0.35 }], c = h + 2.5, m = sag(c + 0.9, 'c02'), upp = m + 0.75, m2 = sag(upp + 0.65, 'c03'), b = m2 + 1.05,   /* 24/12: 0,9 s kortare, samma tre hopp */ zg = ZS[0] - 0.85;
  const HR = [RSID, { t: upp + 0.12, T: 0.4, ...RSID, bage: 0.2, sats: 0.06, vikt: 0.7 }], gomd = t => t > c && t < upp ? 1 : 0;
  scenen({ a, b, kam: [[a, sida(1.0, 1.2, 28, 0.4)], [c, ogon(0.35, 2.9, 0.8)]], r: HR, l: t => { const k = lage(H, t); return t < c ? k : { ...lage([{ z: zg, y: BOTTEN, rot: t < upp - 0.3 ? PI : -0.55 }], t) }; }, er: t => ({ vand: 38, vift: 0.6 * R(t, upp + 0.6, upp + 0.9), nick: 12 * pl(t, c + 0.2, upp, 0.3) }),
    el: t => t < c ? { vift: 0.4 } : t < upp - 0.3 ? { ner: -0.02 + 1.0 * R(t, upp - 0.62, upp - 0.32), tip: 0.6, nick: 65, svUpp: 0.5, vift: 1.5 }   /* bara den uppåtböjda svansspetsen sticker upp och viftar (24/12: ryggen och den liggande svansen syntes som två platta gula fält bakom kanten) */   /* hon dyker ner innan hon vänder sig, så att ryggen inte försvinner i en ruta */ : { ner: 0.95 * (1 - R(t, upp, upp + 0.28)) - 0.1 * puls(t, upp + 0.2, 0.35), vift: 1, vand: -20, nick: -4 }, br: [[-9, PÅ.l, 0.5], [c, P(0, 0.2, -4), 0.55], [c + 1.0, P(0, 0.2, 5), 0.55], [c + 2.0, P(0, -0.4, zg), 0.55], [upp + 0.2, PÅ.l, 0.5]], bl: [[-9, P(-0.3, -0.8, -0.4), 0.35], [c, KAMMAL, 0], [upp, KAMMAL, 0.6]],
    ur: t => { UT.leende = 1; UT.forv = Math.max(0.4 * pl(t, c + 0.2, upp, 0.3), 0.9 * pl(t, upp + 0.1, upp + 0.75, 0.1)); UT.glad = t > upp + 0.8 ? 1 : 0; }, ul: t => { UTL.leende = 1; UTL.oppen = 0.7 * pl(t, upp + 0.05, upp + 0.7, 0.12); UTL.glad = t > upp + 0.7 ? 1 : 0; }, blinkR: [c + 0.8] });
  hoppLjud(H, 'l', 0.85); lj(c + 0.3, 'prassel-gras-1', 0.35, { langd: 0.6, fade: 0.25 }); lj(m + 0.05, 'lilla-fniss-1', 0.4, { langd: 0.6, fade: 0.2 }); lj(upp + 0.02, 'pip-dino-1', 0.9); lj(upp + 0.15, 'dino-hopp-1', 0.5); lj(m2 + 0.1, 'dinon-fniss-2', 0.7); lj(m2 + 0.35, 'lilla-fniss-1', 0.65); T = b; }

// Upp igen, tre hopp, helt själv
{ const a = T, h = a + 1.0, H = [{ z: ZS[0] - 0.85, y: BOTTEN }, { t: h, T: 0.46, z: ZS[1] - 0.05, y: TOPP[1], bage: 0.24, sats: 0.7 }, { t: h + 1.0, T: 0.44, z: ZS[2] - 0.05, y: TOPP[2], bage: 0.22, sats: 0.45 }, { t: h + 2.0, T: 0.5, z: LZK + 0.35, y: 0, bage: 0.3, sats: 0.45 }], sk = h + 4.2, m = sag(h + 3.05, 'c04'), b = m + 0.45; H.push({ t: sk, T: 0.4, z: LZK + 0.35, bage: 0.18, sats: 0.3, vikt: 0.6 });
  scenen({ a, b, kam: [[a, sida(1.25, 1.2, 28, 0.4)], [h + 2.85, ogon(LZK - 0.55, 2.9, 0.85, 0.1)]], r: t => lage([RSID], t), l: H, er: () => ({ vand: 38, vift: 0.5 }), el: t => ({ vift: 0.5 + 0.7 * R(t, h + 2.6, h + 2.9), nick: -6 }), br: [[-9, PÅ.l, 0.55]], bl: [[-9, P(-0.4, 0.9, 3), 0.3], [h + 2.7, KAMMAL, 0.5]], ur: () => { UT.glad = 0.45; UT.leende = 1; }, ul: t => { UTL.leende = 1; UTL.glad = t > h + 2.55 && t < m - 1.6 || t > m - 0.4 ? 1 : 0; UTL.full = 0.4 * pl(t, h - 0.6, h, 0.2); }, blinkL: [h + 0.7, m - 1.2], blinkR: [h + 1.6] });
  hoppLjud(H, 'l', 0.85); lj(h + 2.75, 'dinon-glad-2', 0.0001); T = b; }

// Dunk … dunk. Småstenarna hoppar till, blommorna skakar, och båda vänder huvudet mot kullarna. En jättedino går förbi långt borta (&jatte=0 tar bort henne).
// Sist översikten snett uppifrån: en rund häl, tre tår och spåren bort mot kullarna
const JATTE = q.get('jatte') !== '0', DUNK = [], OVER = [V3(-9.6, 12.6, 3.75), V3(1.75, 0, -0.55)]; let JGAR = [0, 0], RUNT = [1e9, 1e9];
{ const RJ = RSID, LJ = { z: LZK + 0.35, x: 0.1, rot: PI }, TAKT = 1.35, BORT = P(110, 13, -40);
  const STUDS = (L, t) => { const d = t - (DUNK.findLast((x, i) => i && x <= t) ?? -9), y = d < 0.2 ? 0.055 * Math.sin(PI * d / 0.2) : 0, k = lage(Array.isArray(L) ? L : [L], t); return k.mark === null ? k : { ...k, y: k.y + y, mark: k.mark + y }; }, RJ2 = { z: EH - 0.8, x: 3.7 }, LJ2 = { z: EH + 1.65 }   /* dit de hoppar när det dunkar: bort från kanten, nära platserna i översikten */, er0 = t => ({ vand: 38, vift: 0.35 }), el0 = t => ({ vift: 0.4 });
  if (JATTE) { const a = T, d0 = a + 0.9, m = sag(d0 + TAKT + 0.85, 'c04b'), b = m + 0.45, up = d0 + TAKT + 0.35, HR = [RJ, { t: d0 + 0.1, T: 0.4, ...RJ, ...RJ2, bage: 0.24, sats: 0.05, vikt: 0.8 }], HL = [LJ, { t: d0 + 0.15, T: 0.32, ...LJ, ...LJ2, bage: 0.15, sats: 0.05, vikt: 0.7 }]; hoppLjud(HR, 'r', 0.5); hoppLjud(HL, 'l', 0.5);
    scenen({ a, b, kam: [[a, ogon(EH + 0.2, 4.2, 0.8)], [d0 + TAKT - 0.12, ogon(EH + 0.25, 2.6, 1.2)]], r: t => STUDS(HR, t), l: t => STUDS(HL, t), er: t => ({ ...er0(t), nick: -4 }), el: t => ({ ...el0(t) }),
      br: [[-9, PÅ.l, 0.5], [d0 + 0.3, P(-0.3, 0.2, EH + 0.2), 0.45], [up, P(-0.6, 2.9, EH - 5), 0.6]], bl: [[-9, PÅ.r, 0.4], [d0 + 0.25, P(-0.3, 0.1, EH - 0.5), 0.5], [up + 0.12, P(-0.5, 2.7, EH - 6), 0.65]],
      ur: t => { UT.leende = t < d0 ? 1 : 0; UT.glad = t < d0 ? 0.45 : 0; UT.forv = 0.8 * R(t, d0 + 0.05, d0 + 0.2); UT.oppen = 0.35 * pl(t, up + 0.1, up + 1.0, 0.15); }, ul: t => { UTL.leende = 1; UTL.oppen = 0.5 * pl(t, d0 + 0.1, d0 + 0.8, 0.12) + 0.6 * pl(t, up + 0.15, up + 1.2, 0.15); }, blinkR: [d0 + 1.0], blinkL: [d0 + 0.95] });
    // Reaktionsslaget (24/12): mellan jätten och översikten ser dinorna på varandra med stora ögon, lilla dinon skuttar till, och så tittar båda ner mot gropen.
    // Malins replik delas i sin egen paus (P1 s in i tagningen, mellan "En jättedino!" och "Och gropen …"): tagningen är orörd, pausen blir 1,3 s längre.
    const c = b, k4 = KEY.find(x => x.startsWith('c04c')), P1 = 1.52, kl = c + 2.3 + 1.25, kl2 = kl + 1.3, m2 = kl2 + 0.27 + ROST_L[k4] - P1, e = m2 + 1.35; JGAR = [c, kl]; RUNT = [kl2 + 0.25, kl2 + 2.35];
    MALIN.push([c + 2.3, k4, P1, { langd: P1, fade: 0.08 }], [kl2 + 0.27, k4, ROST_L[k4] - P1, { fran: P1, fadeIn: 0.05 }]); for (let t = d0; t < e - 0.2; t += TAKT) DUNK.push(t);
    DUNK.forEach((t, i) => { lj(t, `dunk-${i % 4 + 1}`, t > kl ? 0.35 : 0.8); lj(t, 'steg-stor-1', t > kl ? 0.2 : 0.5, { langd: 1.2, fade: 0.5 }); });
    scenen({ a: c, b: kl, kam: [[c, [V3(-7.4, 1.75, EH + 2.28), V3(0, 1.55, EH + 0.58)]]], r: t => STUDS({ ...RJ2, rot: 2.2 }, t), l: t => STUDS({ ...LJ, ...LJ2, rot: 1.9 }, t), er: t => ({ vand: 38, nick: -6, vift: 0.5 }), el: t => ({ ...el0(t), nick: -6 }), br: [[-9, BORT, 0.5]], bl: [[-9, BORT, 0.5]],
      ur: () => { UT.forv = 0.6; }, ul: () => { UTL.leende = 1; }, blinkR: [c + 1.7] });
    lj(c + 1.0, 'pip-dino-2', 0.6);
    { const se = kl + 0.3, ner = kl + 0.92, HL2 = [{ ...LJ, ...LJ2 }, { t: se + 0.08, T: 0.3, ...LJ, ...LJ2, bage: 0.13, sats: 0.06, vikt: 0.6 }], GROP = P(-0.3, -0.6, EH - 1.6); hoppLjud(HL2, 'l', 0.45);
      scenen({ a: kl, b: kl2, kam: [[kl, ogon(EH + 0.6, 2.3, 1.1)]], r: t => STUDS({ ...RJ, ...RJ2 }, t), l: t => STUDS(HL2, t), er: t => ({ vand: 38, vift: 0.5, nick: -6 + 12 * R(t, ner, ner + 0.3) }), el: t => ({ vift: 1.2, nick: -6 + 14 * R(t, ner, ner + 0.3), vand: 30 * pl(t, se, ner + 0.25, 0.2) }),
        br: [[-9, P(-0.6, 2.9, EH - 5), 0.6], [se, PÅ.l, 0.5], [ner, GROP, 0.5]], bl: [[-9, P(-0.5, 2.7, EH - 6), 0.65], [se, KAMMAL, 0.6], [ner, GROP, 0.5]],   /* rosa dinon ser på lilla dinon, lilla dinon ser på oss: i den här bilden står hon i profil, och mot rosa dinon hade hon vänt bort ansiktet */
        ur: t => { UT.forv = 0.9; UT.oppen = 0.5 * pl(t, kl - 0.2, ner, 0.15); }, ul: t => { UTL.leende = 1; UTL.oppen = 0.6 * pl(t, se, ner + 0.15, 0.12); } });
      lj(kl + 0.05, 'dinon-oj-1', 0.6); lj(se + 0.12, 'lilla-oj-1', 0.5); }
    T = kl2;
    scenen({ a: kl2, b: e, kam: [[kl2, OVER]], r: t => lage([{ z: EH - 0.6, x: 4.7, rot: -1.9 }], t), l: t => lage([{ ...LJ, z: EH + 2.2, rot: PI }], t), er: t => ({ nick: 22 * R(t, kl2 + 0.2, kl2 + 0.7), vift: 0.8 }), el: t => ({ nick: 24 * R(t, kl2 + 0.1, kl2 + 0.6), vift: 1 }), br: [[-9, P(0, -1, 0.3), 0.5]], bl: [[-9, P(0, -1, 0.3), 0.5]], ur: () => { UT.leende = 1; }, ul: () => { UTL.leende = 1; } });
    lj(RUNT[0], 'krita-ritar-2', 0.8, { langd: 2.2, loop: true, fade: 0.3 }); lj(RUNT[1], 'tindra-2', 0.5); lj(m2 + 0.35, 'dinon-undrar-1', 0.6); T = e; }
  else { const a = T, e = a + 4; scenen({ a, b: e, kam: [[a, [V3(-7.6, 11.0, 4.2), V3(3.3, 0, -1.5)]]], r: t => lage([{ ...RJ, rot: 2.5 }], t), l: t => lage([LJ], t), er: () => ({ nick: 22, vift: 0.8 }), el: () => ({ nick: 24, vift: 1 }) }); T = e; } }

// Trollsländan kommer tillbaka. Den här gången stannar rosa dinon vid kanten och tittar ner
const LSID = { z: EH + 3.45, x: 1.9, rot: -1.95 };   // 0,7 m längre bort från rosa dinon (24/12): i närbilden stod hon bakom svansen
{ const a = T, z0 = EH + 4.9, z1 = EH + 0.62, S0 = a - 0.5, S1 = a + 2.7, lz = t => z0 + (z1 - z0) * _ramp((t - S0) / (S1 - S0), 0.18), ner = S1 + 0.25, upp = ner + 1.6, la = upp + 1.3, m = sag(la + 0.85, 'c05'), b = m + 0.7;
  const fl = TB_([[-0.1, 1.75, EH + 2.3], [-0.1, 1.72, z1 - 1.8], [-0.15, 1.78, z1 - 1.7], [0, 1, 0], [-0.3, 3.5, 5]], [[a - 0.1, S1 - 0.1], [upp - 0.3, upp], [upp + 0.25, la], [b + 5, b + 6]], { sitt: [3], blick: [null, { x: -0.6, z: 1 }, { x: -0.6, z: 1 }, { x: -1, z: -0.3 }] });
  scenen({ a, b, kam: [[a, ogon(EH + 1.35, 3.5, 0.95)], [upp + 0.05, ogon(z1 - 0.55, 2.35, 0.9, -0.35)]], r: t => ({ ...lage([{ z: lz(t), rot: PI }], t) }), l: t => lage([LSID], t), er: t => ({ spring: (z0 - lz(t)) / 0.54, sv: Math.min(1, Math.abs(lz(t + 0.02) - lz(t - 0.02)) / 0.04 / 0.35), nick: -7 * (1 - R(t, ner, ner + 0.4)) + 10 * pl(t, ner, upp, 0.4), vand: 12, vift: R(t, la + 0.2, la + 0.5) }), el: t => ({ vand: -30, vift: 0.4, nick: 0 }),
    br: [[-9, t => fl(t)?.p, 0.42], [ner, P(-0.4, -0.7, 0.8), 0.65], [upp - 0.1, t => fl(Math.min(t, la - 0.5))?.p, 0.35], [la - 0.15, () => nosen().add(new THREE.Vector3(-0.12, -0.2, 0)), 0.5], [la + 0.95, () => nosen().add(new THREE.Vector3(-0.12, -0.2, 0)), 0.35]], bl: [[-9, PÅ.r, 0.5]], ur: t => { UT.glad = t < ner ? 0.45 : 0; UT.forv = 0.7 * pl(t, ner, ner + 1.0, 0.15); UT.leende = R(t, ner + 1, ner + 1.4); if (t > la + 0.85 && t < la + 2.35) UT.glad = 1; else if (t >= la + 2.35) UT.glad = 0.45; UT.forv += 0.4 * pl(t, la, la + 0.85, 0.1); }, ul: t => { UTL.oppen = 0.6 * pl(t, S1 - 0.55, S1 + 0.1, 0.12); UTL.leende = 1; UTL.glad = t > ner + 1 ? 1 : 0; }, blinkR: [upp + 0.4, la + 0.1, la + 3.1], blinkL: [a + 1.2], tr: fl, trNos: [upp + 0.25, la, () => nosen().add(new THREE.Vector3(-0.02, 0.1, 0.05))], stomm: [a, S1, t => (z0 - lz(t)) / 0.54], damm: [[S1 - 0.1, z1 - 0.3, 0, 0.5, 7]] });
  lj(a, 'trollslanda-surr-1', 0.3, { langd: la - a, loop: true, fadeIn: 0.4, fade: 0.3 }); lj(S1 - 0.6, 'pip-dino-3', 0.9); lj(S1 - 0.1, 'sten-gras-1', 0.5, { langd: 0.7, fade: 0.25 }); lj(la + 0.1, 'pop-1', 0.2); T = b; }

// Hej då: de vinkar med huvudet och svansen, kritringen, svart
let RING_T, HEJ;
{ const a = T, zc = EH + 2.6, m = sag(a + 1.1, 'c06'), b0 = m + 0.35; HEJ = a; RING_T = b0; T = b0 + 2.25 + 0.6; const v = t => Math.sin(2 * PI * 0.85 * (t - a - 0.4)) * R(t, a + 0.4, a + 0.8), nR = a + 1.1 + 0.45, nL = a + 1.1 + 1.54 + 0.45;   // när Malin säger rosa dinon och lilla dinon
  const fl = TB_([[-0.5, 2.6, zc - 3.2], [-0.45, 1.95, zc - 0.1], [-0.5, 2.6, zc + 4]], [[a - 0.3, a + 1.1], [b0 + 9, b0 + 10]], { blick: [null, { x: -1, z: 0 }] });
  lj(a, 'trollslanda-surr-1', 0.22, { langd: 2.0, loop: true, fadeIn: 0.2, fade: 0.4 }); lj(a + 2.0, 'pop-1', 0.15);
  scenen({ a, b: T, kam: [[a, ogon(zc, 2.9, 0.95, 0.12)]], r: t => lage([{ z: zc - 0.72, rot: -PI / 2 - 0.35 + 0.7, x: 0.2 }], t), l: t => lage([{ z: zc + 0.78, rot: -PI / 2 - 0.3, x: 0.1 }], t), er: t => ({ vand: 38, sned: 15 * v(t), vift: 1, nick: 7 + 8 * puls(t, nR, 0.55) }), el: t => ({ vift: 1.1, nick: 9 * puls(t, nL, 0.55) }), rullL: t => 0.24 * v(t + 0.25), tr: fl, trNos: [a + 0.75, a + 1.95, () => VARLD(LKRONA), new THREE.Vector3(-0.9, 0, -0.35)], br: [[-9, KAMMAL, 0.4]], bl: [[-9, KAMMAL, 0.4]], ur: t => { UT.glad = t > nR - 0.05 && t < nR + 0.85 || t > b0 + 1.45 ? 1 : 0.45; UT.leende = 1; }, ul: t => { UTL.glad = t > nL - 0.05 && t < nL + 0.85 || t > b0 + 1.5 ? 1 : 0; UTL.leende = 1; UTL.oppen = 0.45 * pl(t, a + 1.95, a + 2.4, 0.1); }, blinkR: [a + 0.9, nL - 0.4], blinkL: [a + 1.3, b0 + 0.6] });
  lj(a + 0.12, 'dinon-hej-1', 0.8); lj(m + 0.1, 'pip-dino-1', 0.6); }

// ================= Körningen =================
let VAT = 0, ORO = 0;   // rosa dinons blanka ögon och oroliga bryn (0–1)
function fruktP(t) { const F = FRUKT_; if (!F?.p0 || t < F.pu || t > F.fa) return null; const u = (t - F.pu) / (F.fa - F.pu), p = F.p0.clone().lerp(MUNR, u); p.y += 0.3 * 4 * u * (1 - u); return p; }   // ur lilla dinons mun, i en båge till rosa dinons
const munL = () => LILLA.MC.clone().applyMatrix4(LILLA.B.neck1.matrixWorld).lerp(lillaNos(), 0.3);
// frukten är röda druvor som i avsnitt 1 (Sanna 25/12: "make fruit like red grapes"), saften likaså. Förut grön
const MUNR = new THREE.Vector3();
function stockP(i, t) { const S = STK[i]; if (!S) return null; if (t >= S.putt) { const [z, y] = rullLage(i, t - S.putt); return V3(-0.4, y, z); } return V3(-0.4, RAD[i], LZ[i]); }
function stockar(t, vick) { STK.forEach((S, i) => { const M = STOCK[i]; M.grp.visible = t >= S.fyll[1]; if (!M.grp.visible) return; let z = LZ[i], y = RAD[i], rot = 0, d = 0;
  if (t < S.fall[1]) y += LYFT[i] * (1 - Math.max(0, (t - S.fall[0]) / (S.fall[1] - S.fall[0])) ** 2); else if (t < S.putt) { const e = t - S.duns; y += 0.07 * RAD[i] / 0.3 * Math.abs(Math.sin(PI * e / 0.2)) * Math.exp(-7 * e) * (e < 0.6 ? 1 : 0); d = e < 0.5 ? 0.1 * Math.cos(2 * PI * 3 * e) * Math.exp(-8 * e) : 0; } else [z, y, rot] = rullLage(i, t - S.putt);
  if (i === 2 && vick && t > vick[0] && t < vick[1]) { rot = -0.05 * (1 - Math.cos(2 * PI * 2.2 * (t - vick[0]))) * R(vick[1] - t, 0, 0.3); z += rot * RAD[2]; }
  M.grp.position.set(0, y, Z0 + z); M.grp.scale.set(1, 1 - d, 1 + 0.5 * d); M.rull.rotation.x = rot; }); }
// kritans teckning av stocken: samma form som 3D-stocken i samma kamera (Sanna 23/12: "improve drawing stock"). Ändträet, stammen bakåt, två årsringar, tre barkstreck och en kvist; sedan fylls den riktiga stocken i
const lager = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d'); }, FYL = lager();
function stockLinjer(i) { const y0 = RAD[i] + LYFT[i], z0 = LZ[i], pt = (x, v, k = 1) => tillBild(V3(x, y0 + k * RAD[i] * Math.sin(v), z0 + k * RAD[i] * Math.cos(v))), xf = -LB / 2, xb = LB / 2, N = 72, vl = j => j / N * 2 * PI, C = tillBild(V3(xf, y0, z0)), D = Array.from({ length: N }, (_, j) => pt(xb, vl(j))), E = Array.from({ length: N }, (_, j) => pt(xf, vl(j)));
  const inne = p => { let c = false; for (let a = 0, b = N - 1; a < N; b = a++) if ((E[a][1] > p[1]) !== (E[b][1] > p[1]) && p[0] < (E[b][0] - E[a][0]) * (p[1] - E[a][1]) / (E[b][1] - E[a][1]) + E[a][0]) c = !c; return c; };
  // manteln syns där dess normal pekar mot kameran: vinklarna mellan de två tangenterna
  const kz = kam.position.z - Z0 - z0, ky = kam.position.y - y0, mitt = Math.atan2(ky, kz), halv = Math.acos(Math.min(1, RAD[i] / Math.hypot(ky, kz))), v0 = mitt - halv, v1 = mitt + halv, L = P_ => 'M' + P_.map(p => p.map(q2 => q2.toFixed(1)).join(' ')).join('L');
  const ring = (k, a0) => L(Array.from({ length: 61 }, (_, j) => pt(xf, a0 + j / 60 * 2 * PI, k * (1 + 0.03 * Math.sin(3 * j / 60 * 2 * PI + i))))) + 'Z', bak = Array.from({ length: 25 }, (_, j) => pt(xb, v0 + (v1 - v0) * j / 24));
  const kropp_ = L([...Array.from({ length: 13 }, (_, j) => pt(xf + LB * j / 12, v0)), ...bak.slice(1, -1), ...Array.from({ length: 13 }, (_, j) => pt(xb - LB * j / 12, v1))]);
  const syns = [0.3, 0.5, 0.7].map((u, j) => { const v = v0 + (v1 - v0) * u, s0 = [0.12, 0.42, 0.2][j], s1 = [0.6, 0.92, 0.72][j], Q = Array.from({ length: 9 }, (_, k) => pt(xf + LB * (s0 + (s1 - s0) * k / 8), v + 0.04 * Math.sin(k))); return Q.filter(p => !inne(p)); }).filter(Q => Q.length > 4).map(L);
  const alla = [...D, ...E], xs = alla.map(p => p[0]), ys = alla.map(p => p[1]), M = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  return { drag: [ring(1, 2.2), kropp_, ring(0.68, 1.6), ring(0.34, 0.8), ...syns], mitt: M, R: Math.max(...alla.map(p => Math.hypot(p[0] - M[0], p[1] - M[1]))) * 1.08, vx: Math.min(...xs), C }; }
function fyllStock(i, t) { const S = STK[i], Q = stockLinjer(i), f = mjukk((t - S.fyll[0]) / (S.fyll[1] - S.fyll[0])), q2 = W / 1920; ctx.save(); ctx.beginPath(); for (let j = 0; j <= 48; j++) { const a = j / 48 * 2 * PI, rr = Q.R * f * (1 + 0.05 * Math.sin(5 * a + i) + 0.03 * Math.sin(9 * a)) * 1.06; ctx.lineTo((Q.mitt[0] + rr * Math.cos(a)) * q2, (Q.mitt[1] + rr * Math.sin(a)) * q2); } ctx.clip(); ctx.drawImage(FYL.canvas, 0, 0); ctx.restore(); }
function ritaKrita(t) { let h = ''; STK.forEach((S, i) => { if (t < S.T.in[0] || t > S.T.ut[1]) return; const Q = S.Q ??= stockLinjer(i), k = ritfart((t - S.T.rit[0]) / (S.T.rit[1] - S.T.rit[0])), B = ritBana(Q.drag, k, { t, farg: '#5a3823', attr: 'fill="none" stroke="#000" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"' }), f = (t - S.fyll[0]) / (S.fyll[1] - S.fyll[0]);
  if (k > 0 && f < 1) h += `<g opacity="${linjeOpacitet(Math.max(0, f)).toFixed(2)}">${B.html}</g>`;
  const kr = kritaFas(t, S.T, { start: B.start, spets: B.spets, slut: B.slut, vanta: [Math.max(120, Q.vx - 260), Math.max(150, Q.mitt[1] - 60)], s: KRITAN.SKALA_SCEN }); if (kr) h += kritaBild(kr.x, kr.y, kr); });
  if (KRITA2 && t > KRITA2[0] && t < KRITA2[1]) { const [a, b, n] = KRITA2, i = mjukk((t - a) / 0.7), hopp = -26 * Math.abs(Math.sin(PI * (t - n) / 0.45)) * (t > n && t < n + 0.9 ? 1 : 0); h += kritaBild(2100 + (1130 - 2100) * i + 5 * Math.sin(1.2 * t), 60 + (250 - 60) * i + hopp + 4 * Math.sin(1.7 * t), { s: KRITAN.SKALA_SCEN, v: KRITAN.VINKEL_VANTAR + 7 * Math.sin(2 * PI * 0.9 * (t - n)) * pl(t, n, b, 0.4) }); }   // kritan hoppar till och svajar: varsågod
  return h; }
// rosa dinons blanka ögon: samma ljusa rand som lilla dinon får av UTL.vata
function blankaR(t) { if (Math.max(VAT, ORO) < 0.02 || UT.glad > 0.5 || blink > 0.5) return; for (const k of OGON) { const [p, n] = varld(k), y = yta(p, n, AV.b * S, AV.h * S), f = n.clone().normalize().dot(kam.position.clone().sub(p).normalize()); if (!y.synlig || f < 0.05) continue; const h = 1 - 0.3 * UT.ledsen, rv = Math.hypot(...y.v);
  if (VAT > 0.02) { ctx.save(); ellips(y, 0, -(1 - h), 1, h); ctx.clip(); ctx.globalAlpha = 0.75 * VAT * mjukk((f + 0.1) / 0.3); ctx.fillStyle = '#bfe3f6'; ctx.beginPath(); ctx.ellipse(y.c[0], y.c[1] + rv * (1.3 - 0.3 * VAT + 0.04 * Math.sin(9 * t)), rv * 1.1, rv * 0.5, 0, 0, 2 * PI); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = Math.max(VAT, ORO) * mjukk(Math.min(1, Math.max(0, (f - 0.2) / 0.25))); ctx.strokeStyle = '#a8325c'; ctx.lineWidth = Math.max(2, rv * 0.17); ctx.lineCap = 'round'; const s = proj(nosen())[0] > y.c[0] ? 1 : -1, by = y.c[1] - rv * 1.6; ctx.beginPath(); ctx.moveTo(y.c[0] - s * rv * 0.75, by + rv * 0.32); ctx.quadraticCurveTo(y.c[0], by, y.c[0] + s * rv * 0.6, by - rv * 0.3); ctx.stroke(); ctx.restore(); } }

for (const k of KORT.slice(1)) { k.visible = false; } (window.KORT_SKUGGOR ?? []).forEach((m, i) => { if (i < 3) m.visible = false; }); for (const F of window.FLER ?? []) F.m.visible = F.sk.visible = false;
const NER = [INTRO - 1.0, INTRO + 0.9], PMAX = 26 * RG, DRIFT = 8 * RG, scVid = t => SC.find(s => t >= s.a && t < s.b) ?? SC.at(-1), kamVid = (s, t) => s.kam.findLast(k => t >= k[0] - 1e-6)[1], TOM = {};
let AKT = null, MUNLJ = [];   // scenen just nu, för mätningarna; MUNLJ: dinornas läten [t, längd, öppning, lilla], fylls sist i filen
function figurer(t) { const s = AKT = scVid(t), er = s.er?.(t) ?? TOM, el = s.el?.(t) ?? TOM, [kp, km] = kamVid(s, t);
  for (const k in UT) UT[k] = 0; for (const k in UTL) UTL[k] = 0; blink = 0; BLINK_L = 0; BARL = 0; VAT = ORO = 0; window.LILLA_T = t; Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: false, KLASE_SVEP_POS: -1 });
  kam.position.copy(kp); kam.lookAt(km); kam.updateMatrixWorld();
  const kr = typeof s.r === 'function' ? s.r(t) : lage(s.r, t); poseR(t, kr, er); s.ur?.(t); if (s.blinkR?.some(b => t > b && t < b + 0.13)) blink = 1;
  if (s.l) { poseL(t, typeof s.l === 'function' ? s.l(t) : lage(s.l, t), el); s.ul?.(t); if (s.blinkL?.some(b => t > b && t < b + 0.13)) BLINK_L = 1; LILLA.skugga.visible = LILLA.grp.position.y > -0.3 && (LILLA.grp.position.z - Z0 > EH + 0.45 || LILLA.grp.position.x > 1.2); }
  else LILLA.grp.visible = LILLA.skugga.visible = false;
  for (const [mt, md, mk, ml] of MUNLJ) if (t > mt && t < mt + md) { const o = mk * pl(t, mt, mt + md, 0.09); if (ml) UTL.oppen = Math.max(UTL.oppen, o); else UT.oppen = Math.max(UT.oppen, o); }
  OG.r.copy(ogonMitt()); if (s.l) OG.l.copy(lillaOgon()); MUNR.copy(rosieMun());
  blick(t, s.br, sikta); if (s.l) { blick(t, s.bl, lillaSikta); if (s.rullL) rullaL(s.rullL(t)); }
  OG.r.copy(ogonMitt()); if (s.l) OG.l.copy(lillaOgon()); MUNR.copy(rosieMun());
  return s; }
// jättedinon vid horisonten: avsnitt 1:s långhals (platt färg, halvgenomskinlig som dis), men mycket större och bara i sin egen scen. Ett steg per dunk
let JD = null, JM_ = null;
if (JATTE) { const HJ = +(q.get('jattehojd') ?? 24), gl = await new GLTFLoader().loadAsync('../../meshy-prov/da1-langhals/langhals-cow-walk.glb'), g = gl.scene;
  g.traverse(o => { if (o.isMesh) { const img = o.material?.map?.image; o.material = new THREE.MeshBasicMaterial({ map: img ? plattTextur(img) : null, color: img ? 0xffffff : 0x8fa88a, fog: false }); const map = o.material.map; if (map) { const c2 = map.image.getContext('2d'); c2.save(); c2.globalAlpha = 0.3; c2.fillStyle = '#dfe4cf'; c2.fillRect(0, 0, map.image.width, map.image.height); c2.restore(); map.needsUpdate = true; } o.material = kritKropp({ map }, o.geometry); o.frustumCulled = false; o.renderOrder = 0.2; JM_ = o; } });   // täckande färg, lite dis inblandat i färgen (Sanna 23/12: "improve dino no opacity")
  if (JM_.isSkinnedMesh) { const skal = new THREE.SkinnedMesh(JM_.geometry, konturMaterial(new THREE.Color('#4f7f78'))); skal.bind(JM_.skeleton, JM_.bindMatrix); skal.frustumCulled = false; skal.renderOrder = 0.1; JM_.add(skal); }
  const mix = new THREE.AnimationMixer(g), klipp = gl.animations[0]; mix.clipAction(klipp).play(); mix.setTime(0); g.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(g, true), sk = HJ / (box.max.y - box.min.y); g.scale.setScalar(sk); g.position.y = -box.min.y * sk;
  const rot = new THREE.Group(); rot.add(g); rot.rotation.y = PI; rot.visible = false; scen.add(rot); const skC = document.createElement('canvas'), w = skC.width = 256, h = skC.height = 64, c = skC.getContext('2d'); { c.setTransform(1, 0, 0, h / w, 0, 0); const G2 = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); G2.addColorStop(0, 'rgba(62,92,48,.6)'); G2.addColorStop(0.6, 'rgba(62,92,48,.42)'); G2.addColorStop(1, 'rgba(62,92,48,0)'); c.fillStyle = G2; c.fillRect(0, 0, w, w); }
  const sku = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(skC), transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false })); sku.rotation.y = -PI / 2; sku.scale.set(24, 1.7, 1); sku.position.set(3.2, 0.35, 5); sku.renderOrder = 0.15; rot.add(sku);   // markskuggan vid fötterna
  JD = { rot, mix, huvud: JM_.skeleton.getBoneByName('head'), T: klipp.duration, sk }; }
// jättens ansikte (Sanna 24/12: "polish big dino face", sedan "giant face can be small, no mouth"): bara ett litet öga och en svag kind, ingen mun och ingen
// näsborre. Det ritas i huvudets egen riktning (halsbenet → huvudbenet), så att det sitter kvar när huvudet lutar och gungar i gången. Hon blinkar, och när
// lilla dinon har pipit (u 1,0) blir ögat en glad båge: hon har sett dem. Måtten är i bildpunkter vid 39 px mellan benen och skalas med avståndet.
function jattensAnsikte(t, ctx_) { if (!JD?.rot.visible || (JD.bakom && !ctx_)) return; const ctx = ctx_ ?? lager2d.getContext('2d'); const h = tillBild(JD.huvud.getWorldPosition(new THREE.Vector3())), n = tillBild(JD.huvud.parent.getWorldPosition(new THREE.Vector3())), L = Math.hypot(h[0] - n[0], h[1] - n[1]) || 1, ux = (h[0] - n[0]) / L, uy = (h[1] - n[1]) / L, upp = ux > 0 ? -1 : 1;
  const q2 = W / 1920, u = t - JGAR[0], blink = Math.abs(u - 0.75) < 0.1, glad = R(u, 1.75, 2.1), M = '#23404a', ex = -12, ey = -11;
  ctx.save(); ctx.scale(q2, q2); ctx.transform(ux, uy, upp * uy, -upp * ux, h[0], h[1]); ctx.scale(L / 39, L / 39); ctx.lineCap = ctx.lineJoin = 'round';   // x framåt längs nosen, y neråt
  ctx.filter = 'blur(1.5px)'; ctx.globalAlpha = 0.3 + 0.12 * glad; ctx.fillStyle = '#f29a98'; ctx.beginPath(); ctx.ellipse(-3, 1, 6.5, 4.5, 0, 0, 2 * PI); ctx.fill(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  ctx.strokeStyle = ctx.fillStyle = M;
  if (glad > 0.5) { ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey + 3, 5.8, PI + 0.4, 2 * PI - 0.4); ctx.stroke(); }   // glatt stängt öga: en båge uppåt
  else if (blink) { ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey - 3, 5.8, 0.3, PI - 0.3); ctx.stroke(); }
  else { ctx.beginPath(); ctx.ellipse(ex, ey, 5.6, 7, 0, 0, 2 * PI); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 1.7, ey - 2.6, 2.1, 0, 2 * PI); ctx.fill(); }
  ctx.restore(); }
function jatte(t) { if (!JD) return; JD.rot.visible = t >= JGAR[0] - 1e-6 && t < JGAR[1]; const u = t - JGAR[0]; if (JD.rot.visible) { JD.mix.setTime((u + 0.4) * JD.T / 2.7); JD.rot.position.set(112, 0, Z0 - 32 - 2.6 * u); } }
// jordklumpar på rosa dinons huvud och nos efter fallet: sitter fast i huvudbenet, flyger av en i taget när hon skakar sig
const JORDK = (() => { vila(); hel.rotation.set(0, 0, 0); hel.position.set(0, 0, 0); hel.updateMatrixWorld(true); kropp.skeleton.update(); kropp.computeBoundingSphere(); const o = ogonMitt(), n = nosen(), rc = new THREE.Raycaster(), ut = [];
  for (const [dx, dz, rr, i] of [[0.02, -0.02, 0.062, 0], [-0.09, 0.03, 0.045, 1], [-0.05, -0.12, 0.05, 2], [0.08, -0.08, 0.05, 3], [-0.04, 0.3, 0.042, 4], [-0.13, -0.05, 0.036, 5]]) { rc.set(new THREE.Vector3(o.x + dx, o.y + 1, o.z - 0.05 + dz), new THREE.Vector3(0, -1, 0)); const t = rc.intersectObject(kropp, false)[0]; if (!t) continue;
    const g = new THREE.Group(), geo = new THREE.IcosahedronGeometry(rr, 3), p = geo.attributes.position; for (let j = 0; j < p.count; j++) { const v = new THREE.Vector3().fromBufferAttribute(p, j), q2 = 1 + 0.16 * Math.sin(v.x / rr * 3 + i) * Math.cos(v.z / rr * 4 + 2 * i) + 0.1 * Math.sin(v.y / rr * 5); p.setXYZ(j, v.x * q2 * 1.25, v.y * q2 * 0.75, v.z * q2 * 1.1); }
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: ['#7a4e33', '#8a5c3b', '#6b4329'][i % 3], fog: false, transparent: true })), sk = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#4c2e1c', side: THREE.BackSide, fog: false, transparent: true })); sk.scale.setScalar(1.13); m.renderOrder = 11.6; sk.renderOrder = 11.5; g.add(sk, m); g.position.copy(t.point); g.position.y += rr * 0.3; scen.add(g); BEN.head.attach(g); g.visible = false; ut.push(g); }
  return ut; })();
// punkten överst på lilla dinons huvud, fäst i halsbenet: där landar trollsländan i hej då
const LKRONA = (() => { const L = LILLA; L.grp.visible = true; for (const n in L.B) L.B[n].quaternion.copy(L.V[n]); L.grp.rotation.set(0, 0, 0); L.grp.scale.setScalar(LS); L.grp.position.set(0, 0, 0); L.grp.updateMatrixWorld(true); L.km[0].skeleton.update(); L.km[0].computeBoundingSphere(); const o = lillaOgon(), rc = new THREE.Raycaster(new THREE.Vector3(o.x, o.y + 1, o.z - 0.06), new THREE.Vector3(0, -1, 0)), k = new THREE.Object3D(); k.position.copy(rc.intersectObject(L.km[0], false)[0]?.point ?? o.clone().setY(o.y + 0.15)); k.position.y += 0.035; scen.add(k); L.B.neck1.attach(k); return k; })();
function jordPa(t, s) { const pa = s.jord || t > FALLTID && t < SKAK[0]; JORDK.forEach((g, i) => { g.visible = !!pa && t < (i === 4 ? FNYS : SKAK[0] + 0.12 + 0.17 * i); }); }
const runtF = t => { const u = Math.min(1, Math.max(0, (t - RUNT[0]) / (RUNT[1] - RUNT[0]))); return 0.5 * u + 0.5 * mjukk(u); };
function runtPa(t, s) { const pa = JATTE && t >= RUNT[0] && s.a <= RUNT[0] && s.b > RUNT[0];   /* översikten: scenen där linjen ritas (förut s.a === JGAR[1], som slutade stämma när reaktionsslaget kom emellan 24/12) */ G.RUNT_.forEach((m, i) => { const f = !pa || (i && window.DALEN) ? 0 : i ? R(t, RUNT[1] - 0.1 + 0.22 * i, RUNT[1] + 0.35 + 0.22 * i) : runtF(t); m.visible = f > 0; m.geometry.setDrawRange(0, 6 * Math.round(G.N * f)); }); }
function runtKrita(t) { if (!JATTE || t < JGAR[1] || t > RUNT[1] + 0.8) return ''; const th = -PI / 2 + 2 * PI * runtF(t), [x, z] = G.P(th, 1), [px, py] = tillBild(V3(1.07 * x, 0, z * 1.07)), ut = mjukk((t - RUNT[1] - 0.1) / 0.65); return kritaBild(px + 250 * ut, py - 1300 * ut, { s: KRITAN.SKALA_SCEN, v: KRITAN.VINKEL_VANTAR - 15 + 5 * Math.sin(2 * PI * 1.1 * t) }); }
const klump = (x, y, q2, i, op) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 47) % 360}) scale(${q2.toFixed(2)})" d="M-10 1C-11 -6 -4 -10 2 -9C9 -8 12 -2 10 4C7 9 -1 10 -6 8C-9 6 -10 4 -10 1Z" fill="${['#7a4e33', '#8f6040', '#66402a'][i % 3]}" stroke="#4c2e1c" stroke-width="1.6" opacity="${op.toFixed(2)}"/>`;
window.DALEN?.vind(0);   // träden, gräset och växterna står still, som i Dinoland 4 (Sanna 27/12: "Stäng av vajandet i träd, gräs och växter")
function skakar(t) { let d = 9, k = 1; for (const x of DUNK) if (t >= x) d = t - x; if (t >= TIDIG && t < TIDIG + 1.3) { d = t - TIDIG; k = 0.7; }   /* det tidiga dunket är långt borta: svagare */ const h = k * Math.abs(Math.sin(PI * d / 0.17)) * Math.exp(-7 * d) * (d < 0.6 ? 1 : 0); G.STENAR.forEach(([m, y], i) => { m.position.y = y + 0.11 * h * (0.7 + 0.3 * Math.sin(5 * i)); }); G.BLOMMOR.forEach((m, i) => { m.material.rotation = 0.2 * k * Math.sin(2 * PI * 4.5 * d + i) * Math.exp(-5 * d) * (d < 1.2 ? 1 : 0); }); G.TUVOR.forEach((m, i) => { m.material.rotation = 0.12 * k * Math.sin(2 * PI * 4.5 * d + i) * Math.exp(-5 * d) * (d < 1.2 ? 1 : 0); }); }
// ögon och munnar ritas ovanpå 3D-bilden: när någon är nere i gropen klipps de vid kanten närmast kameran, så att de inte syns genom gräset
function overKanten() { if (Math.min(OG.r.y, AKT.l ? OG.l.y : 9, MUNR.y) > 0.02) return; const n = 144, p = Array.from({ length: n + 1 }, (_, i) => { const [x, z] = G.P(i / n * 2 * PI); return proj(V3(x, 0, z)); }), topp = -200, xs = p.map(v => v[0]), ruta = (x0, x1, y0, y1) => { ctx.moveTo(x0, topp); ctx.lineTo(x1, topp); ctx.lineTo(x1, y1); ctx.lineTo(x0, y0); ctx.closePath(); };
  ctx.beginPath(); ruta(-9999, Math.min(...xs), H + 200, H + 200); ruta(Math.max(...xs), 9999, H + 200, H + 200); for (let i = 0; i < n; i++) { const [a, b] = p[i][0] < p[i + 1][0] ? [p[i], p[i + 1]] : [p[i + 1], p[i]]; ruta(a[0] - 0.5, b[0] + 0.5, a[1], b[1]); } ctx.clip('nonzero'); }
const MASK = lager(), ANS = lager();
function bara(objs, till) { const bg = scen.background, dolda = scen.children.filter(o => o.visible && !o.isLight && !objs.includes(o)); dolda.forEach(o => o.visible = false); scen.background = null; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); r.render(scen, kam);
  till.clearRect(0, 0, W, H); till.drawImage(r.domElement, 0, 0, W, H); dolda.forEach(o => o.visible = true); scen.background = bg; r.shadowMap.autoUpdate = true; }
// ansiktena ritas ovanpå 3D-bilden: den som står längre bort får sitt ansikte utsuddat där den närmare kroppen täcker (Sanna 23/12: "make sure mouth dont overlay yellow dino")
function ansikten(t, l) { if (!l) { ansikte(); blankaR(t); return; } const rFram = kam.position.distanceTo(OG.r) < kam.position.distanceTo(OG.l), sudda = c => { c.save(); c.globalCompositeOperation = 'destination-out'; c.drawImage(MASK.canvas, 0, 0); c.restore(); };
  if (rFram) { ctx.clearRect(0, 0, W, H); ansikteLilla(); sudda(ctx); ANS.clearRect(0, 0, W, H); ANS.drawImage(ctx.canvas, 0, 0); ansikte(); blankaR(t); ctx.save(); ctx.globalCompositeOperation = 'destination-over'; ctx.drawImage(ANS.canvas, 0, 0); ctx.restore(); }
  else { ansikte(); blankaR(t); sudda(ctx); ansikteLilla(); } }
let TP = null;
// ---- putsen 25/12 (Sanna: "Build into the film", efter stillbilderna stills/puts/fore-efter.jpg): platsen, ljuset i gropen och jätten bakom kullarna ----
{ const duk = (w, h, rita) => { const c = document.createElement('canvas'); c.width = w; c.height = h; rita(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const steg = PUTS;
  // 1. PLATSEN: Jättarnas stig. Sandstigen mellan slänterna hamnar bakom gropen; de egna spåren längre bort göms (dalens målade spår går upp längs stigen)
  if (window.DALEN) { const M = +(q.get('dalm') ?? 74.5), DZ = +(q.get('dalz') ?? 4); DALEN.flytta(M, Z0 + DZ); DALEN.bandZ = +(q.get('band') ?? 48); for (const g of SPARG) g.visible = false;
    for (const o of [...DALEN.tuvor, ...DALEN.blommor, ...DALEN.vaxter]) { const z = o.position.z + DALEN.grupp.position.z - Z0; if (Math.hypot(o.position.x / 3.4, (z + 0.45) / 4.2) < 1) o.visible = false; }   // inget växer i gropen
    for (const o of DALEN.fotspar) if (o.position.x < 4) o.visible = false;   /* de platta spåren på ängen: gropen är spåret här */
    steg.push(t => DALEN.stall(t)); }
  // 2. GROPEN: skugga som djupnar nedåt (genomskinliga skikt i gropens form) och tätast under kanten mot solen, plus en varm ljusfläck på botten där solen når ner
  if (q.get('grop') !== '0') { const NL = 28, L = EH - EV, st = +(q.get('grop') || 1);   // &grop=0 stänger av
    for (let i = 1; i <= NL; i++) { const u = i / (NL + 0.6), d = u * D_, N = G.N, f = new THREE.Shape(Array.from({ length: N }, (_, j) => { const th = j / N * 2 * PI; return new THREE.Vector2(...G.P(th, 1 + (G.KB(th) - 1) * u)); }));
      const kant = EH - d / 0.36, t = duk(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0), k = v => Math.min(1, Math.max(0, (v - EV) / L)); gr.addColorStop(0, 'rgba(70,38,52,0.008)'); gr.addColorStop(k(kant - 0.7), 'rgba(70,38,52,0.008)'); gr.addColorStop(k(kant + 0.5), 'rgba(70,38,52,0.036)'); gr.addColorStop(1, 'rgba(70,38,52,0.04)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
      t.repeat.set(0, 1 / L); t.offset.set(0.5, -EV / L);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: st, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.rotation.x = PI / 2; m.position.set(0, -d, Z0); m.renderOrder = 11; scen.add(m); }
    const pol = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.0), new THREE.MeshBasicMaterial({ map: duk(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,214,150,0.34)'); gr.addColorStop(0.55, 'rgba(255,214,150,0.16)'); gr.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); }), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    pol.rotation.set(-PI / 2, 0, -PI / 2); pol.position.set(0.1, -D_ + 0.006, Z0 + EV + 1.75); pol.renderOrder = 0.5; scen.add(pol); }
  // 3. JÄTTEN: större, bakom kullarna (ritas före horisontbandet), blekare och varmare av diset, ingen markskugga. Hon går i sandstigens öppning
  if (window.DALEN && JD && q.get('jatten') !== '0') { const k = +(q.get('jatten') || 1.6); JD.rot.scale.setScalar(k); JD.bakom = true;
    // ansiktet ritas i 3D-bilden i jättens eget lager, så att palmerna och kullarna framför henne täcker det också (Sanna 25/12: "hide the giant's eye when her head is behind the palm leaves")
    { const c = document.createElement('canvas'); c.width = W; c.height = H; const cx = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: true, alphaTest: 0.004, fog: false })); m.frustumCulled = false; m.renderOrder = -0.9705;   // skriver djup där ansiktet är, som jättens kropp gör: fonden bakom ritas annars över det
      m.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n gl_Position = vec4(position.xy, -0.999, 1.0);'); };   // hela bilden, oavsett kamera
      scen.add(m); JD.ans = (t => { m.visible = JD.rot.visible; if (!m.visible) return; kam.updateMatrixWorld(); cx.clearRect(0, 0, W, H); jattensAnsikte(t, cx); tex.needsUpdate = true; }); }   // läggs i PUTS efter raden som ställer henne på plats
    JD.rot.traverse(o => { if (!o.isMesh) return; if (o.geometry.type === 'PlaneGeometry') { o.visible = false; return; } o.material.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -+(q.get('jklipp') ?? 3))]; r.localClippingEnabled = true;   /* benen syntes som en blek rand under kullarna */ o.renderOrder = o.renderOrder < 0.15 ? -0.972 : -0.971; const map = o.material.map; if (map?.image?.getContext) { const c = map.image.getContext('2d'); c.save(); c.globalAlpha = 0.42; c.fillStyle = '#f6dcc6'; c.fillRect(0, 0, map.image.width, map.image.height); c.restore(); map.needsUpdate = true; } else o.material.color?.set('#9fb9a6'); });
    const JX = +(q.get('jx') ?? 112), JZ = +(q.get('jz') ?? 23), JF = +(q.get('jf') ?? 7); steg.push(t => { if (JD.rot.visible) JD.rot.position.set(JX, +(q.get('jy') ?? -8.5), Z0 + JZ - JF * (t - JGAR[0])); }); steg.push(JD.ans); }
}
window.seek = async t => { const s = figurer(t); stockar(t, s.vick); jatte(t); skakar(t); jordPa(t, s); runtPa(t, s);
  const dx = Math.min(1, Math.max(0, t / NER[1])), pitch = t < NER[1] ? PMAX * (1 - mjukk((t - NER[0]) / (NER[1] - NER[0]))) + DRIFT * (1 - dx - dx * dx + dx ** 3) : 0;
  if (t < NER[1] && !TP) { kam.rotateX(PMAX); kam.updateMatrixWorld(); const d = new THREE.Vector3(); kam.getWorldDirection(d); TP = kam.position.clone().addScaledVector(d, 140); kam.rotateX(-PMAX); }
  const far = pitch ? 600 : 200; if (kam.far !== far) { kam.far = far; kam.updateProjectionMatrix(); } if (pitch) kam.rotateX(pitch); kam.clearViewOffset(); kam.updateMatrixWorld();
  const iGrop = hel.position.y < -0.35; skuggaF.position.set(hel.position.x, iGrop ? -D_ + 0.003 : 0.003, hel.position.z); skuggaF.visible = iGrop || hel.position.z - Z0 > EH + 0.3 || hel.position.z - Z0 < EV - 0.3 || hel.position.x > 1;
  sol.position.copy(hel.position).add(SOL_OFF); sol.target.position.copy(hel.position); sol.target.updateMatrixWorld();
  if (TROLL) { let L = s.tr?.(t) ?? null; if (L && s.trNos) { const u = mjukk((t - s.trNos[0]) / (s.trNos[1] - s.trNos[0])); if (u > 0) { const n = s.trNos[2](), p = L.p.clone().lerp(n, u); p.y += 0.25 * Math.sin(PI * u) * (1 - u); L = { ...L, p, vila: mjukk((t - s.trNos[1]) / 0.3), rikt: s.trNos[3] ?? new THREE.Vector3(-0.8, 0, -0.6), lut: 0, nick: 0 }; } } if (L) L.blink = [6.2, 9.0, 13.2, s.b - 1.2]; TROLL.stall(t, L); TROLL.grupp.traverse(o => { if (o.isMesh) o.renderOrder = 12; }); }
  scen.onBeforeRender = () => {}; window.FAGLAR_T = t; vandKort(); const fyllS = STK.findIndex(S => t > S.fyll[0] && t < S.fyll[1]); if (s.l) bara([kam.position.distanceTo(OG.r) < kam.position.distanceTo(OG.l) ? hel : LILLA.grp], MASK);
  let STB = null; if (fyllS >= 0) { STOCK[fyllS].grp.visible = true; bara([STOCK[fyllS].grp], STB = FYL); STOCK[fyllS].grp.visible = false; }
  for (const p of PUTS) p(t);
  r.render(scen, kam); ctx.clearRect(0, 0, W, H); ctx.save(); overKanten(); window.MUN_PX = null; ansikten(t, s.l); ctx.restore(); jattensAnsikte(t); if (STB) fyllStock(fyllS, t); const fp = fruktP(t); if (fp) fruktDel('tre-1', fp, t > FRUKT_.pu ? -7 * (t - FRUKT_.pu) : 0.1, 1.15);
  let h = '';
  for (const [t0, z, y, st, n] of s.damm ?? []) { const u = t - t0; if (u < 0 || u > 1.1) continue; const p = V3(-0.3, y, z), [x, yb] = tillBild(p), m = Math.abs(yb - tillBild(p.clone().setY(y + 1))[1]); h += damm(x, yb, u, m * st, n, y > -0.1); }
  if (JD?.rot.visible && !JD.bakom) for (const t0 of DUNK) { const u = t - t0; if (u > 0 && u < 1.1) { const [x, y] = tillBild(JD.rot.position.clone().add(new THREE.Vector3(-1, 0, -4))); h += damm(x, y + 4, u, 95, 7, false); } }
  (s.jord ?? []).forEach(([t0], b) => { const u = t - t0; if (u < 0 || u > 0.95) return; const [x, y] = tillBild(OG.r.clone().add(new THREE.Vector3(0, 0.16, 0))), m = pxPerM(OG.r) * 1080 / H, sid = b % 2 ? 1 : -1; for (let j = 0; j < 8; j++) { const q2 = Math.abs(Math.sin((j + 1) * 12.9 + b * 7.7)), vx = sid * (0.35 + 1.25 * q2) * (j % 4 === 3 ? -0.6 : 1), vy = 0.7 + 1.1 * Math.abs(Math.sin(j * 5.1 + b));   // klumparna slungas åt det håll huvudet går
      const px = x + (sid * 0.12 + vx * u) * m, py = y - (vy * u - 2.6 * u * u) * m; if (j === 7) h += `<path transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(200 * u * sid + 40 * b).toFixed(0)})" d="M0 -14Q5 0 0 14" fill="none" stroke="#6f7f3f" stroke-width="5" stroke-linecap="round" opacity="${(1 - R(u, 0.6, 0.95)).toFixed(2)}"/>`; else h += klump(px, py, m * (0.0016 + 0.0026 * q2 ** 2), j + b, 1 - R(u, 0.65, 0.95)); } });
  if (s.fnys && t > s.fnys && t < s.fnys + 0.8) { const u = t - s.fnys, m = pxPerM(OG.r) * 1080 / H, [x, y] = tillBild(nosen()); for (let j = 0; j < 4; j++) h += klump(x + (0.05 + (1.5 - 0.35 * j) * u) * m, y - (0.05 + (0.9 - 0.2 * j) * u - 2.4 * u * u) * m, m * [0.0042, 0.002, 0.0015, 0.0012][j], j, 1 - R(u, 0.5, 0.8)); }   // klumpen på nosen blåser iväg
  (s.ras ?? []).forEach(([t0, z, n], b) => { const u = t - t0; if (u < 0 || u > 0.75) return; for (let j = 0; j < n; j++) { const q2 = Math.abs(Math.sin((j + 1) * 7.3 + b * 3.1)), sid = z > 0 ? -1 : 1, p = V3(-0.32 + 0.6 * Math.abs(Math.sin(j * 3.7 + b)), -0.04 - 0.25 * q2 * u - 2.6 * u * u, z + sid * (0.05 + (0.1 + 0.35 * q2) * u)), [x, y] = tillBild(p), m = pxPerM(p) * 1080 / H; h += klump(x, y, m * (0.0009 + 0.0011 * q2), j + b, 1 - R(u, 0.22, 0.42)); } });   // smulor som rasar från kanten
  for (const [j, t0] of (s.saft ?? []).entries()) if (t > t0 && t < t0 + 0.9) { const [x, y] = window.MUN_PX ?? tillBild(rosieMun());   /* saften kommer ur munnen där den ritas (index.html), inte ur munnens mitt i 3D: framifrån låg den mitt i ansiktet */ h += saft(x, y, t - t0, j + 1, 5, 0.6); }
  h += ritaKrita(t) + runtKrita(t); if (t < NER[1]) h += titel(t);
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
  add({ t: 0, fil: EFF + 'dino-natur/dino-natur-1.m4a', vol: 0.1, langd: RING_T + 1.5, loop: true, fadeIn: 1, fade: 1.5 }); lj(0.2, 'fagelkvitter-1-stark', 0.5, { langd: INTRO + 1.5, fadeIn: 0.8, fade: 1.2 }); lj(NER[0] + 0.1, 'swoosh-1', 0.7); /* ploppen till det gamla introts bokstäver är borta (Sanna 26/12) */
  if (q.has('rost')) for (const [t, id, , x] of MALIN) add({ ...x, t, fil: `produktion/da2/dinon-sitter-fast/rost/${id}.m4a`, vol: 2.5 * ({ a15: 2.3, b08: 2.1, b12: 1.6, c01: 1.6, a06: 1.5, b11: 1.4, a05: 1.25, c04b: 1.4, b01: 1.3 }[id.split('-')[0]] ?? 1) });   /* de svagt inspelade replikerna lyfts, tagningarna är orörda */ }
window.LJUD = L_.filter(c => c.t < T && c.vol > 0.001).sort((a, b) => a.t - b.t);
// Munnen följer lätena (25/12): glad, hej, pip, pust och fniss öppnar munnen lite när de hörs. Där scenen redan öppnar den mer gäller scenens. Undrar och ledsen låter med stängd mun
{ const SORT = [[/^dinon-(glad|hej)/, 0.5, 0.5], [/^(pip-dino|lilla-glad)/, 0.4, 0.5], [/pust/, 0.7, 0.4], [/fniss/, 0.55, 0.3]];
  MUNLJ = window.LJUD.flatMap(c => { const n = c.fil.split('/').pop(), S = c.vol > 0.2 && SORT.find(x => x[0].test(n)); return S ? [[c.t + 0.03, S[1], S[2], /^(lilla-|pip-dino)/.test(n)]] : []; }); }
window.TIDER = { langd: +T.toFixed(2), malin: MALIN.map(([t, k, l]) => [k, +t.toFixed(2), +(t + l).toFixed(2)]), scener: SC.map((s, i) => [i + 1, +s.a.toFixed(2), +s.b.toFixed(2), s.kam.map(k => +k[0].toFixed(2))]), stockar: STK.map(S => ({ duns: S.duns, ord: S.ord, putt: S.putt })), ZS, LZ, EH, EV };
{ const F = FRUKT_; figurer(F.pu); F.p0 = munL(); }
window.FILM = { BENR, figurer, stockar, stockP, RAD, SC, MALIN, STK, RULL, V3, G, EH, EV, STOCK, get akt() { return AKT; }, matt: t => { const s = figurer(t); return { rn: nosen(), ln: s.l ? lillaNos() : null, ro: ogonMitt(), lo: s.l ? lillaOgon() : null, rosie: hel.position.clone(), lilla: s.l ? LILLA.grp.position.clone() : null }; } };   // för mätningarna (koll.mjs)
window.DBG = u => eval(u);   // mätning från node (strip.mjs --js), här så att filmens egna namn syns
}
