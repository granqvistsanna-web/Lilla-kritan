// Dinoland 5: stillbildsprov av vattnet i dammen. Körs sist i avsnitt 2:s filmblock (se prov.html), så poseR/poseL, kamerorna och ansiktena gäller här.
// Bildens nummer är tiden: 1 pölen · 2 full damm · 3 rosa dinon ligger, lilla dinon på ryggen · 4 översikt · 5 vatten till magen · 6 torr, sprucken botten. Bara stillbilder, inget rör sig.
// Dammen (Sanna 24/12: "lets use another bigger pond not a massive footstep", sedan "bigger pond more organic shape"): ca 13 × 9,5 m, med vikar och uddar, sluttande stränder, 0,75 m djup på mitten. Vattnet är ett plan, så strandlinjen flyttar sig utåt av sig själv.
const DJUP = 0.75, NIVA = { 1: -0.70, 2: -0.13, 3: -0.13, 4: -0.13, 5: -0.40, 6: null };   // ytans höjd: pölen 5 cm, full damm 62 cm djup på mitten, 5 magen 35 cm, 6 torr
const FARG = '#7fc0dc', LJUS = '#e4f5f8', MORK = '#5ea6c8', PXM = 240, X0 = -6, Z1 = 9, BREDD = 12, LANGD = 17;   // canvas i världens mått: 240 px per meter
const DP = (th, k = 1) => { const c = Math.cos(th), s = Math.sin(th), m = 1 + 0.08 * Math.sin(2 * th + 0.5) + 0.13 * Math.sin(3 * th + 3.4) + 0.085 * Math.sin(4 * th + 0.4) + 0.03 * Math.sin(7 * th + 1); return [4.2 * k * c * m, 6.6 * k * s * m]; };   // [x, z − Z0]
const FLAT = 0.6, djup = k => -DJUP * (1 - mjukk((k - FLAT) / (1 - FLAT)) ** 1.15), kVid = y => { let a = FLAT, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; djup(m) < y ? a = m : b = m; } return a; };   // plan mitt, sedan en mjuk sluttning
const duk2 = () => { const c = document.createElement('canvas'); c.width = BREDD * PXM; c.height = LANGD * PXM; return c.getContext('2d'); }, pxl = (x, z) => [(x - X0) * PXM, (Z1 - z) * PXM];
const vag = (g, k, vobb = 0, lag = 0) => { g.beginPath(); for (let i = 0; i < 240; i++) { const th = i / 240 * 2 * PI, [x, z] = DP(th, k * (1 + vobb * (Math.sin(23 * th) + 0.6 * Math.sin(41 * th + 1)) - lag * (1 + Math.sin(4 * th + 2) * Math.sin(3 * th)))); g[i ? 'lineTo' : 'moveTo'](...pxl(x, z)); } g.closePath(); };
const tex = g => { const t = new THREE.CanvasTexture(g.canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); return t; };

// bort med fotspåren, stockarna, rötterna; blommorna, småstenarna och tuvorna flyttas till dammens kant
for (const o of [...scen.children]) if (!FORE.has(o)) scen.remove(o);
const strand = (o, th, k) => { const [x, z] = DP(th, k); o.position.x = x; o.position.z = Z0 + z; o.visible = true; scen.add(o); };
[[0.1, 1.17], [0.62, 1.16], [-0.42, 1.15], [-0.95, 1.17], [1.2, 1.12]].forEach(([th, k], i) => strand(G.BLOMMOR[i], th, k));
[[0.35, 1.02], [0.45, 1.05], [-0.7, 1.03], [2.5, 1.03], [-2.3, 1.04]].forEach(([th, k], i) => { G.STENAR[i][0].scale.multiplyScalar(1.7); strand(G.STENAR[i][0], th, k); });
for (const o of scen.children) if (o.isSprite && !o.userData.blomma) { const x = o.position.x, z = o.position.z - Z0, th = Math.atan2(z / 6.6, x / 4.2); if (Math.hypot(x, z) < 1.08 * Math.hypot(...DP(th))) o.visible = false; }
[[0.3, 1.1], [-0.15, 1.1], [-0.6, 1.09]].forEach(([th, k], i) => { const o = G.TUVOR[i]?.clone(); if (o) strand(o, th, k); });
{ const R_ = 2000, f = new THREE.Shape([[-R_, -R_], [R_, -R_], [R_, R_], [-R_, R_]].map(p => new THREE.Vector2(...p))); f.holes.push(new THREE.Path(Array.from({ length: 240 }, (_, i) => { const [x, z] = DP(i / 240 * 2 * PI); return new THREE.Vector2(x, -(Z0 + z)); })));
  const geo = new THREE.ShapeGeometry(f); mark.geometry = geo; scen.traverse(o => { if (o.material?.isShadowMaterial) o.geometry = geo; }); }
// torr botten: få, breda, mjuka sprickor i stora plattor (ett skevt tegelmönster), som tonar ut mot stranden
let BOTTNEN;
function sprickor(g) { const l = duk2(), sl = slumpare(31), S = 0.95, NX = 14, NY = 20, nod = Array.from({ length: NY + 1 }, (_, j) => Array.from({ length: NX + 1 }, (_, i) => pxl(X0 + (i + ((i + j) % 2 ? 0.12 : -0.12) + 0.42 * (sl() - 0.5)) * S, Z1 - (j + ((i + j) % 2 ? 0.2 : -0.2) + 0.42 * (sl() - 0.5)) * S)));
  l.fillStyle = '#a57d52';
  const drag = (a, b, w0, w1, n = 14) => { const dx = b[0] - a[0], dy = b[1] - a[1], v = 0.22 * (sl() - 0.5), f = 6 * sl(); for (let u = 0; u <= n * 6; u++) { const s = u / (n * 6), o = v * Math.sin(PI * s) + 0.018 * Math.sin(9 * s + f) * Math.sin(PI * s); l.beginPath(); l.arc(a[0] + dx * s - dy * o, a[1] + dy * s + dx * o, (w0 + (w1 - w0) * s) * PXM / 2, 0, 2 * PI); l.fill(); } };
  const kant_ = (a, b) => { const x = sl(), W = () => 0.035 + 0.045 * sl(); if (x < 0.13) return; if (x < 0.32) { const m = 0.5 + 0.2 * sl(); return drag(a, [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m], W(), 0.008); }   // några saknas, några smalnar av mitt i plattan
    drag(a, b, W(), W()); if (sl() < 0.3) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, v = 2 * PI * sl(); drag([mx, my], [mx + 0.3 * PXM * Math.cos(v), my + 0.3 * PXM * Math.sin(v)], 0.03, 0.006, 6); } };
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) { if (i < NX) kant_(nod[j][i], nod[j][i + 1]); if (j < NY && (i + j) % 2) kant_(nod[j][i], nod[j + 1][i]); }
  l.globalCompositeOperation = 'destination-in'; l.filter = 'blur(40px)'; vag(l, 0.74); l.fill(); g.drawImage(l.canvas, 0, 0); }
// dammens botten: en skål med målad jord, ljus vid stranden och mörkare mot mitten, gräskant ytterst
{ const N = 160, M = 44, p = [], uv = [], ix = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const k = j / M, [x, z] = DP(i / N * 2 * PI, k); p.push(x, djup(k), Z0 + z); const [a, b] = pxl(x, z); uv.push(a / (BREDD * PXM), 1 - b / (LANGD * PXM)); if (j < M && i < N) { const q2 = j * (N + 1) + i; ix.push(q2, q2 + N + 1, q2 + 1, q2 + 1, q2 + N + 1, q2 + N + 2); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ix); geo.computeVertexNormals();
  const jord = torr => { const g = duk2(), sl = slumpare(5); g.fillStyle = '#7d9f55'; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.filter = 'blur(6px)'; for (const [k, f] of torr ? [[0.995, '#c39c6c'], [0.86, '#cba675'], [0.7, '#d2b083'], [0.5, '#d8b98d']] : [[0.995, '#b88f63'], [0.86, '#a97d54'], [0.74, '#9a6d47'], [0.6, '#8a5f3f'], [0.44, '#7b5439']]) { vag(g, k, k > 0.95 ? 0.004 : 0.003, k > 0.95 ? 0.022 : 0); g.fillStyle = f; g.fill(); } g.filter = 'none';
  g.save(); vag(g, 0.96); g.clip(); g.lineCap = 'round'; for (let i = 0; i < 900; i++) { const th = 2 * PI * sl(), k = Math.sqrt(sl()), d = 0.05 + 0.09 * sl(); g.strokeStyle = sl() < 0.5 ? 'rgba(226,190,142,0.16)' : 'rgba(84,52,32,0.14)'; g.lineWidth = 6 + 10 * sl(); g.beginPath(); for (let u = 0; u <= 4; u++) g.lineTo(...pxl(...DP(th + d * u / 4, k))); g.stroke(); }
  for (let i = 0; i < 26; i++) { const [a, b] = pxl(...DP(2 * PI * sl(), 0.5 + 0.45 * sl())), q2 = 5 + 9 * sl(); g.fillStyle = sl() < 0.5 ? '#c3b196' : '#ab9a80'; g.beginPath(); g.ellipse(a, b, q2, q2 * 1.4, 3 * sl(), 0, 2 * PI); g.fill(); } g.restore();
  if (torr) sprickor(g); return tex(g); };
  const bot = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), sk = scen.children.find(o => o.material?.isShadowMaterial); scen.add(bot); const vat = jord(false), torrT = jord(true); BOTTNEN = n => { bot.material.map = n === 6 ? torrT : vat; bot.material.needsUpdate = true; };
  if (sk) { const s = new THREE.Mesh(geo, sk.material.clone()); s.material.side = THREE.DoubleSide; s.receiveShadow = true; s.position.y = 0.006; scen.add(s); } }
G.P = DP;   // ansiktena klipps vid dammens kant (overKanten)
skuggaF.material.visible = false;

// där kropparna bryter ytan: punkterna i skinnet inom 3 cm från ytan
function brytning(y) { const ut = [], v = new THREE.Vector3(); for (const m of [kropp, LILLA.grp.visible && LILLA.km[0]]) { if (!m) continue; m.updateWorldMatrix(true, false); m.skeleton.update(); for (let i = 0; i < m.geometry.attributes.position.count; i++) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); if (Math.abs(v.y - y) < 0.03) ut.push([v.x, v.z - Z0]); } } return ut; }
// ringar: punkterna växer till skivor, och varje ring är en större skiva med en mindre urklippt. Följer kroppens form av sig själv
function ringar(g, punkter, radier) { for (const [ra, br, op] of radier) { const l = duk2(), skiva = rr => { l.beginPath(); for (const [x, z] of punkter) { const [a, b] = pxl(x, z); l.moveTo(a + rr * PXM, b); l.arc(a, b, rr * PXM, 0, 2 * PI); } l.fill(); };
  l.fillStyle = LJUS; skiva(ra); l.globalCompositeOperation = 'destination-out'; skiva(ra - br);
  const sl = slumpare(7 + Math.round(ra * 100)); l.lineCap = 'round'; for (let i = 0; i < 500 * ra; i++) { l.lineWidth = 6 + 14 * sl(); const x = l.canvas.width * sl(), y = l.canvas.height * sl(), v = 2 * PI * sl(); l.beginPath(); l.moveTo(x, y); l.lineTo(x + 80 * Math.cos(v), y + 80 * Math.sin(v)); l.stroke(); }   // kritan hoppar över här och där
  g.globalAlpha = op; g.drawImage(l.canvas, 0, 0); g.globalAlpha = 1; } }
let YTA = null;
function vatten(n) { YTA?.removeFromParent(); BOTTNEN(n); if (NIVA[n] == null) return; const y = NIVA[n], k = n === 1 ? 0.24 : kVid(y) /* pölen ligger på den plana mitten och har sin egen storlek */, g = duk2(), sl = slumpare(23), djur = brytning(y);
  g.fillStyle = FARG; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.lineCap = 'round';
  if (k > 0.6) { g.filter = 'blur(70px)'; g.globalAlpha = 0.4; g.fillStyle = MORK; vag(g, 0.6); g.fill(); g.globalAlpha = 1; g.filter = 'none'; }   // djupare blått på mitten
  for (let i = 0; i < 700; i++) { const x = g.canvas.width * sl(), z = g.canvas.height * sl(), l = 60 + 170 * sl(); g.strokeStyle = sl() < 0.55 ? 'rgba(255,255,255,0.08)' : 'rgba(60,130,170,0.08)'; g.lineWidth = 7 + 12 * sl(); g.beginPath(); g.moveTo(x, z); g.quadraticCurveTo(x + 10 * sl(), z + l / 2, x + 14 * (sl() - 0.5), z + l); g.stroke(); }   // vaxkritans drag
  g.lineWidth = (n === 1 ? 0.03 : 0.05) * PXM; for (const [dk, op] of [[0.004, 1], [0.035, 0.45]]) { vag(g, k - dk, 0.002); g.globalAlpha = op; g.strokeStyle = LJUS; g.stroke(); g.lineWidth = 0.022 * PXM; } g.globalAlpha = 1;   // ljus rand vid stranden och en tunnare innanför
  g.save(); g.filter = 'blur(12px)'; g.globalAlpha = 0.5; g.fillStyle = MORK; const rr = (n === 1 ? 0.07 : 0.18) * PXM; g.beginPath(); for (const [x, z] of djur) { const [a, c] = pxl(x, z); g.moveTo(a + rr, c); g.arc(a, c, rr, 0, 2 * PI); } g.fill(); g.restore();   // mjuk skugga närmast kroppen
  ringar(g, djur, n === 1 ? [[0.2, 0.022, 0.55], [0.1, 0.028, 0.9]] : [[0.68, 0.024, 0.45], [0.4, 0.032, 0.7], [0.15, 0.042, 0.95]]);
  const P_ = Array.from({ length: 240 }, (_, i) => DP(i / 240 * 2 * PI, k + 0.004)), geo = new THREE.ShapeGeometry(new THREE.Shape(P_.map(([x, z]) => new THREE.Vector2(x, -z)))), uv = geo.attributes.uv, pp = geo.attributes.position; for (let i = 0; i < uv.count; i++) { const [a, c] = pxl(pp.getX(i), -pp.getY(i)); uv.setXY(i, a / g.canvas.width, 1 - c / g.canvas.height); }
  YTA = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(g), fog: false })); YTA.rotation.x = -PI / 2; YTA.position.set(0, y, Z0); scen.add(YTA); }

// ryggens höjd utan taggar när hon ligger (0,12 m från mitten), mätt med en stråle rakt ner
const ryggen = () => { kropp.skeleton.update(); kropp.computeBoundingSphere(); const p = new THREE.Vector3(0.12, 1, -0.1).applyMatrix4(hel.matrixWorld); p.y = 1; return new THREE.Raycaster(p, new THREE.Vector3(0, -1, 0)).intersectObject(kropp, false)[0].point.y; };
SC.length = 0; RING_T = 1e9; const TON = 1e4; let RYGG = 0;
const LIGG = { x: -0.35, z: 0.2, rot: +(q.get('lrot') ?? -PI / 2), y: NIVA[3] + (+(q.get('over') ?? 0.13)) - 0.612, ner: 0.11 };   // ryggen ca 13 cm över ytan, benen vikta under henne
SC.push({ a: TON + 1, b: TON + 2, kam: [[0, [V3(-3.5, 1.75, 2.4), V3(0, -0.12, 0.1)]]], r: () => lage([{ z: -0.15, y: -DJUP }], 0), er: () => ({ nick: 4, vand: 26, fot: 0.5, vift: 0.6 }), br: [[-9, P(-0.7, -0.6, 1.4), 0.45]], ur: () => { UT.leende = 1; } });
SC.push({ a: TON + 2, b: TON + 3, kam: [[0, [V3(-7.4, 4.3, 1.6), V3(0, 0, 0.2)]]], r: () => lage([{ z: -0.5, y: -DJUP }], 0), er: () => ({ nick: -6, vand: 52 }), br: [[-9, KAMMAL, 0.25]], ur: () => { UT.leende = 1; UT.glad = 1; UT.oppen = 0.5; } });
SC.push({ a: TON + 3, b: TON + 4, kam: [[0, [V3(-2.3, 2.0, -4.3), V3(-0.3, 0.32, 0.2)]]], r: () => lage([{ z: LIGG.z, x: LIGG.x, y: LIGG.y, rot: LIGG.rot }], 0), er: () => ({ nick: -4, vand: 10, ner: LIGG.ner }), ur: () => { UT.leende = 1; UT.glad = 1; },
  l: () => lage([{ z: LIGG.z + 0.2, x: LIGG.x + 0.1, y: RYGG - 0.03, rot: PI }], 0), el: () => ({ nick: -4, vand: -12, vift: 0.5 }), ul: () => { UTL.leende = 1; UTL.glad = 1; const L = LILLA; L.grp.rotation.x = -0.1; L.grp.position.y -= 0.03; L.grp.updateMatrixWorld(true); lillaIK(f => { const F = L.FOT0[f], fram = F.z > 0; return V3(LIGG.x + 0.1 - F.x, (fram ? RYGG - 0.03 : NIVA[3] - 0.12) + F.y, LIGG.z + 0.2 - F.z); }, () => 0.1); }   /* framfötterna på ryggen, bakfötterna i vattnet */ });
SC.push({ ...SC[1], a: TON + 4, b: TON + 5, kam: [[0, [V3(-13, 9.5, 1.5), V3(0, -0.3, 0.3)]]] });   // 4: översikt, hela dammens form
SC.push({ a: TON + 5, b: TON + 6, kam: [[0, [V3(-4.3, 2.3, 2.5), V3(0, 0, 0.1)]]], r: () => lage([{ z: -0.15, y: -DJUP }], 0), er: () => ({ nick: -4, vand: 30 }), ur: () => { UT.leende = 1; UT.glad = 1; } });
SC.push({ a: TON + 6, b: TON + 7, kam: [[0, [V3(-4.6, 2.9, 2.9), V3(0, -0.2, 0.2)]]], r: () => lage([{ z: -0.15, y: -DJUP }], 0), er: () => ({ nick: 14, vand: 30 }), br: [[-9, P(-1.4, -0.75, 1.7), 0.7]], ur: () => { UT.forv = 1; } });
const seek0 = window.seek; window.DURATION = 7;
window.seek = async n => { const t = TON + n + 0.4; figurer(t); if (n === 3) { RYGG = ryggen(); figurer(t); } vatten(n); await seek0(t); if (q.has('matt') && NIVA[n] != null) console.error(n, 'ryggen över ytan:', (RYGG - NIVA[n]).toFixed(3), 'strandlinjen k:', kVid(NIVA[n]).toFixed(2)); };
