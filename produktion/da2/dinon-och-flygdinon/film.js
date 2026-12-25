// Dinoland 7: Dinon hittar ett bo (manus 2). GROVFILM före godkännande, inte sedd av Sanna (natten 24–25/12).
// three.js bara som animatic (avsnitt 2:s frusna scen har redan rosa dinon, flygödlan och kritlooken). Den färdiga filmen byggs i fframes.
// Körs sist i bas.html:s modul (index.html). Sökvägarna räknas från ../stenar-till-frukten/ (bas.html:s <base>).
// Dinorna tittar åt +z (höger i bild), kameran står på −x. Meter, marken y = 0. Kullens kort har mitten i z = 0, boet ligger till höger om mitten.
// Djupet: det som rör vid varandra (rosa dinon, ägget, svamparna) står i planet x = 0. Kullens bild står längre bak och boets framkant närmare kameran,
// båda skalade kring kameran (djup) så att de ligger exakt rätt i bild. Mamman (3D) står mellan dem.
// Rattar: &fs=1.9 mammans storlek · &k=2.4 kullens storlek · &text replikerna som text · &np=30 nosens vinkel när hon puttar
{ const PI = Math.PI, sin = Math.sin, cos = Math.cos, kl = x => Math.min(1, Math.max(0, x)), mj = mjukk, n_ = (k, d) => +(q.get(k) ?? d), w = new THREE.Vector3(), w2 = new THREE.Vector3();
  const FS = n_('fs', 2.3), MAPP = '../dinon-och-flygdinon/', TL = new THREE.TextureLoader(), EFF = 'assets/ljud/effekter/', Z0 = 0;
  const R = (t, a, b) => mj((t - a) / (b - a)), pl = (t, a, b, k = 0.25) => R(t, a, a + k) * (1 - R(t, b - k, b)), puls = (t, a, d) => t > a && t < a + d ? sin(PI * (t - a) / d) : 0;
  const rmp = (u, k = 0.2) => u < k ? u * u / (2 * k * (1 - k)) : u > 1 - k ? 1 - (1 - u) ** 2 / (2 * k * (1 - k)) : (u - k / 2) / (1 - k), ut = u => 1 - (1 - u) ** 2, inn = u => u * u;
  const bana = S => t => { let v = S[0][2]; for (const [a, b, v0, v1, e = mj] of S) if (t >= a) v = v0 + (v1 - v0) * e(kl((t - a) / (b - a))); return v; };   // [början, slut, från, till, kurva] i följd
  const K = (y, z, hojd, ky = 0.05) => { const m = new THREE.Vector3(0, y, z); return { m, p: m.clone().addScaledVector(new THREE.Vector3(-1, ky, 0).normalize(), hojd / (2 * Math.tan(15 * RG))) }; };   // kamera: mitt (y, z) och bildens höjd i meter

  // avsnitt 1:s saker göms: palmen, klasen, stenarna, trollsländan, lilla dinon. Ängen, kullarna och himlen är kvar
  const GOM = [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), TROLL?.grupp, LILLA?.grp, LILLA?.skugga]; for (const k of GOM) if (k) k.visible = false;
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 50 }); sol.shadow.camera.updateProjectionMatrix();
  for (const o of scen.children.filter(o => o.isSprite)) if (o.position.z > -11 && o.position.z < 5 && Math.abs(o.position.x) < 2.2) o.visible = false;   // inga tuvor där det händer

  // ================= Marken: sandkullens sluttning (bilder/kulle.json, mätt ur bilden) =================
  const MATT = await (await fetch(MAPP + 'bilder/matt.json')).json(), KJ = await (await fetch(MAPP + 'bilder/kulle.json')).json(), TECK = await (await fetch(MAPP + 'bilder/teckning.json')).json();
  const KS = n_('k', 2.4), PR = KJ.profil.map(([z, y]) => [z * KS, y * KS]), BO = { z: KJ.bo.z * KS, rx: KJ.bo.rx * KS, golv: KJ.bo.golv * KS, kant: KJ.bo.kant * KS, vagg: KJ.bo.vagg_z * KS };
  const profil = z => { const i = PR.findIndex(p => p[0] > z); if (i < 0) return PR.at(-1)[1]; if (i === 0) return PR[0][1]; const [z0, y0] = PR[i - 1], [z1, y1] = PR[i]; return y0 + (y1 - y0) * (z - z0) / (z1 - z0); };
  // kullens trubbiga nos blir en ramp (0,45 m före nosen till 0,4 m efter), så att ägget och fötterna kommer upp mjukt
  const ZT = PR[0][0] - 0.45, ZR1 = PR[0][0] + 0.4, YR1 = profil(ZR1), KR1 = (profil(ZR1 + 0.2) - YR1) / 0.2;
  const botten = z => { if (z <= ZT) return 0; if (z >= ZR1) return profil(z); const L = ZR1 - ZT, u = (z - ZT) / L; return (3 * u * u - 2 * u * u * u) * YR1 + (u * u * u - u * u) * L * KR1; };
  const lut = z => Math.atan2(botten(z + 0.12) - botten(z - 0.12), 0.24);
  // s = sträckan längs marken (s = z på plan mark). Ägget rullar ett halvt varv på HALV meter, så det ligger på sidan i varje viloläge
  const TAB = []; { let s = -16; for (let z = -16; z <= BO.vagg + 0.011; z += 0.01) { TAB.push([z, s]); s += Math.hypot(0.01, botten(z + 0.01) - botten(z)); } }
  const tab = (v, fran, till) => { if (v <= TAB[0][fran]) return TAB[0][till] + v - TAB[0][fran]; let a = 0, b = TAB.length - 1; if (v >= TAB[b][fran]) return TAB[b][till]; while (b - a > 1) { const m = (a + b) >> 1; if (TAB[m][fran] > v) b = m; else a = m; } const u = (v - TAB[a][fran]) / (TAB[b][fran] - TAB[a][fran]); return TAB[a][till] + (TAB[b][till] - TAB[a][till]) * u; };
  const zAv = s => tab(s, 1, 0), sAv = z => tab(z, 0, 1);
  const AA = 0.18, AB = AA * MATT.agg2[0] / MATT.agg2[1], HALV = PI * (3 * (AA + AB) - Math.sqrt((3 * AA + AB) * (AA + 3 * AB))) / 2;   // äggets halva höjd och bredd, halva omkretsen
  const A_ = ZT - 0.3, RAST = [A_ + 2 * HALV, A_ + 4 * HALV, A_ + 6 * HALV], TS = RAST[2] + HALV, NERE = A_ - 2 * HALV, SVS = RAST.map(s => s - 0.38);   // A_: framför kullens fot. RAST: där svamparna tar emot. TS: högst upp. SVS: svamparnas platser
  const SVH = [0.38, 0.46, 0.54], SVZ = SVS.map(zAv), SVJ = [0, n_('svj', 0.08), n_('svj', 0.08)];   // SVJ: svamparna i backen står 8 cm ner i sanden (kullens målade kant ligger innanför bildens kant)

  // ================= Flygödlan (mamman): riggen ur flygdino.js, rosa dinons kritmaterial =================
  const { skapaFlygdino } = await import(MAPP + 'flygdino.js'), { DecalGeometry } = await import('three/addons/geometries/DecalGeometry.js');
  const F = await skapaFlygdino(THREE, { GLTFLoader, mergeVertices, DecalGeometry, kroppMat: (T, g) => kritKropp({ map: plattTextur(T.image) }, g), konturMat: () => { const m = konturMaterial(new THREE.Color('#8c3f24')), f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('normal * 0.0110', 'normal * ' + (0.011 / FS).toFixed(4)); }; return m; } });
  const FG = new THREE.Group(); FG.add(F.hel); FG.scale.setScalar(FS); scen.add(FG); F.kropp.castShadow = false; F.kropp.frustumCulled = false; F.kropp.children.forEach(o => { o.frustumCulled = false; });
  const STA_VIK = [0.9, 0.9, 0.45, 0.8], MX = 0.55;   // vikta vingar · mammans djup: bakom äggen, framför kullens bild
  // står: y = ytan hon står på. rot 0 = magen åt +z (höger), PI = åt vänster, −PI/2 = mot kameran. vik: vingarna (lyft, hand, ned, hand ned)
  const flygSta = (z, y, rot, { x = MX, nick = 0, vand = 0, lut = 0, le = 0.6, oppen = 0, o = 0, glad = 0, stor = 1, vik = STA_VIK, blunda = 0, luta = 0.22 } = {}) => { FG.visible = true; F.markpose({ luta }); F.vingar(...vik); F.vrid('huvud', -0.2 + nick, vand, lut); FG.rotation.order = 'YXZ'; FG.rotation.set(0, rot, 0); FG.position.set(x, y + F.MARK_Y * FS, z); if (FOT_I) FG.position.y += y - mMin(FOT_I, p => p.y).y; F.mun({ le, oppen, o }); F.ogon(blunda ? 0.08 : 1, glad, stor); };
  // Mammans fötter och näbb. Markposens höjd är mätt för luta 0,22: när hon lutar sig över äggen lyfte fötterna från boet, så den lägsta fotpunkten hålls nu mot golvet i varje bildruta. Näbbspetsen mäts, så att hon kan röra vid varje ägg och vid rosa dinons nos
  const mIdx = (namn, w0) => { const g = F.kropp.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, ben = namn.map(n => F.kropp.skeleton.bones.indexOf(F.BEN[n])), ut = []; for (let i = 0; i < si.count; i++) { let v = 0; for (let k = 0; k < 4; k++) if (ben.includes(si.getComponent(i, k))) v += sw.getComponent(i, k); if (v >= w0) ut.push(i); } return ut; };
  const mMin = (I, f) => { FG.updateMatrixWorld(true); F.kropp.skeleton.update(); let b = null, bv = 1e9; for (const i of I) { F.kropp.getVertexPosition(i, w); w.applyMatrix4(F.kropp.matrixWorld); const v = f(w); if (v < bv) { bv = v; b = w.clone(); } } return b; };
  let FOT_I = null; const HUV_I = mIdx(['huvud'], 0.9); FOT_I = mIdx(['fotV', 'fotH'], 0.5).filter((_, i) => i % 3 === 0);
  flygSta(0, 0, 0, { nick: 0.9, luta: 0.5 }); let NABB_I = 0; { let bv = 1e9; FG.updateMatrixWorld(true); F.kropp.skeleton.update(); for (const i of HUV_I) { F.kropp.getVertexPosition(i, w); w.applyMatrix4(F.kropp.matrixWorld); if (w.y < bv) { bv = w.y; NABB_I = i; } } }
  const nabben = () => mMin([NABB_I], () => 0);
  // huvudets vinklar när näbbspetsen ska vara vid (tz, ty) i posen P (z, y, rot, luta …)
  function nabbTill(tz, ty, { z, y, rot, ...P }) { let nick = 0.6, vand = 0; flygSta(z, y, rot, { ...P, nick, vand }); const z0 = nabben().z; flygSta(z, y, rot, { ...P, nick, vand: 0.2 }); const gz = (nabben().z - z0) / 0.2 || 1;
    for (let k = 0; k < 25; k++) { flygSta(z, y, rot, { ...P, nick, vand }); const B = nabben(); nick = kl((nick + 0.8 * (B.y - ty) + 0.6) / 2.2) * 2.2 - 0.6; vand = Math.max(-0.9, Math.min(0.9, vand + 0.6 * (tz - B.z) / gz)); }
    flygSta(z, y, rot, { ...P, nick, vand }); const B = nabben(); return { nick, vand, fel: Math.round(1000 * Math.hypot(B.z - tz, B.y - ty)) }; }

  // flyger med långsamma vingslag (ett slag på 2 s): rot = dit näbben pekar
  function flygFlax(t, p, rot, { bank = 0, styrka = 1, nick = -0.6, le = 0.9 } = {}) { const fas = 2 * PI * t / 2.0; FG.visible = true; F.nollst(); F.hel.rotation.order = 'YXZ'; F.hel.rotation.set(0.9, 0, 0); FG.rotation.order = 'YXZ'; FG.rotation.set(0, rot, -bank); FG.position.copy(p); FG.position.y -= 0.05 * FS * styrka * sin(fas - 0.5);
    F.vingar(0.42 * styrka * sin(fas) + 0.12 * (1 - styrka) + 0.04, 0.22 * styrka * sin(fas - 0.8) + 0.03); F.vrid('huvud', nick + 0.04 * styrka * sin(fas - 1.2), 0, 0); for (const b of ['benV', 'benH']) F.vrid(b, 0.5 + 0.08 * sin(fas - 1.6), 0, 0); F.vrid('svans', 0.12 * sin(fas - 1.4), 0, 0); F.mun({ le }); F.ogon(1); }
  // landningen (ur rörelseprovet prov.js): glider in, bromsar med ett stort vingslag, tar boet med fötterna, fäller vingarna och tittar ner
  function landa(t, LS, LM_, ROT1, TNER = 3.4) { const LM = 0.22; FG.visible = true; F.nollst(); const u = Math.min(1, t / TNER), ux = 1 - (1 - u) ** 2, uy = u ** 1.6, ROT0 = Math.atan2(LM_.x - LS.x, LM_.z - LS.z);
    FG.position.set(LS.x + (LM_.x - LS.x) * ux, LS.y + (LM_.y - LS.y) * uy, LS.z + (LM_.z - LS.z) * ux);
    const broms = mj((t - 2.2) / 1.2), stod = mj((t - TNER) / 0.25), vand = mj((t - 3.6) / 1.0), fall = mj((t - 3.6) / 1.4), luta = 0.9 + (LM - 0.9) * broms, titt = mj((t - 5.0) / 0.7);
    F.hel.rotation.order = 'YXZ'; F.hel.rotation.set(luta, 0, 0); FG.rotation.order = 'YXZ'; FG.rotation.set(0, ROT0 + (ROT1 - ROT0) * vand, 0.08 * sin(PI * Math.min(1, t / 2.2)));
    const glidslag = (1 - mj((t - 1.6) / 0.6)) * 0.42 * sin(2 * PI * (t + 0.2) / 2.0) + 0.08, bromsslag = Math.max(0, sin(PI * kl((t - 2.3) / 1.2))) * 0.75 - 0.25 * mj((t - 3.1) / 0.3), flapp = (1 - broms) * glidslag + broms * bromsslag;
    F.vingar(flapp * (1 - fall) + STA_VIK[0] * fall, (0.22 * sin(2 * PI * t / 2.0 - 0.8) * (1 - broms) + 0.2 * broms) * (1 - fall) + STA_VIK[1] * fall, STA_VIK[2] * fall, STA_VIK[3] * fall);
    F.vrid('huvud', -0.67 * (luta - LM) - 0.2 * stod + 0.3 * titt, 0, 0);
    const ben = 0.5 + (-0.25 - 0.5) * mj((t - 2.4) / 0.8), fot = -1.1 * mj((t - 2.6) / 0.7);
    for (const s of ['V', 'H']) { F.vrid('ben' + s, ben * (1 - stod) - LM * stod, 0, 0); F.vrid('fot' + s, fot, 0, 0); }
    F.vrid('svans', 0.15 * sin(2 * PI * t / 2.0 - 1.4) * (1 - stod) + 0.1 * broms * (1 - stod), 0, 0);
    const efter = Math.max(0, t - TNER); FG.position.y += FS * stod * (-0.03 * Math.exp(-efter * 5) * sin(Math.min(PI, efter * 9)));
    F.mun({ le: 0.6 + 0.4 * titt }); F.ogon([1.2, 4.9].some(b => t > b && t < b + 0.13) ? 0.08 : 1); }
  const mammaHuvud = () => new THREE.Vector3().setFromMatrixPosition(F.BEN.huvud.matrixWorld);

  // ================= Korten ur Flow (bilder/frilagg.py) =================
  const kort = async (namn, hojd, ordning, sjunk = 0) => { const t = await TL.loadAsync(MAPP + `bilder/${namn}.png`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy(); const [bw, bh] = MATT[namn], b = hojd * bw / bh, g = new THREE.PlaneGeometry(b, hojd); g.translate(0, hojd / 2 - sjunk, 0);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); m.rotation.y = -PI / 2; m.renderOrder = ordning; m.userData = { b, h: hojd }; scen.add(m); return m; };
  // djup: saken står egentligen i p (planet x = 0) men ställs på djupet xd, skalad kring kameran: samma plats och storlek i bild
  const djup = (o, p, xd, sk = 1) => { const C = kam.position, s = (xd - C.x) / (p.x - C.x); o.position.copy(C).addScaledVector(w.copy(p).sub(C), s); o.scale.setScalar(s * sk); };
  const NOLL = new THREE.Vector3(), KULLE = await kort('kulle', KJ.hojd * KS, 1), RAND = await kort('bo-fram', KJ.hojd * KS, 2.6), FONDEN = await kort('sandfond', 5.2, 0.3);
  FONDEN.position.set(13, -0.25, -1); if (q.has('utanfond')) FONDEN.visible = false;
  const SV = []; for (let i = 0; i < 3; i++) SV.push(await kort(`svamp${i + 1}`, SVH[i], 1.6 + 0.1 * i, 0.03));
  // äggen: ett kort som snurrar kring sin mitt, och ett gult sken bakom (räkningen)
  const HALO = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(255,212,59,0.95)'); gr.addColorStop(0.5, 'rgba(255,212,59,0.55)'); gr.addColorStop(1, 'rgba(255,212,59,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const nyttAgg = async (namn, ordning) => { const t = await TL.loadAsync(MAPP + `bilder/${namn}.png`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy();
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * AB, 2 * AA), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false })), inre = new THREE.Group(), g = new THREE.Group(); m.renderOrder = ordning; inre.add(m); g.add(inre); g.rotation.y = -PI / 2;
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), new THREE.MeshBasicMaterial({ map: HALO, transparent: true, depthWrite: false, fog: false, opacity: 0 })); halo.position.z = -0.02; halo.renderOrder = ordning - 0.05; halo.visible = false; g.add(halo); scen.add(g); return { g, inre, m, halo }; };
  const AGG = [await nyttAgg('agg2', 2.3), await nyttAgg('agg1', 2.1), await nyttAgg('agg3', 2.2)], HJ = AGG[0];   // HJ: ägget som rullar iväg (en stor fläck)
  const BOZ = [BO.z - 0.47, BO.z, BO.z + 0.47], YB = BO.golv - 0.1, BOX = -0.5;   // äggens platser i boet, botten de står på, djupet (framför mamman, bakom boets framkant)
  function stallAgg(E, zc, yc, th, { xd = 0, x = 0, lys = 0, sk = 1 } = {}) { E.g.visible = true; E.inre.rotation.z = th; djup(E.g, w2.set(x, yc, zc), xd + x, sk); E.halo.visible = lys > 0.01; E.halo.material.opacity = lys; }
  // vickningar och pip: [början, ägg, längd, grader]
  const VICK = [], L_ = [], MALIN = [], KEY = Object.keys(ROST_L), lj = (t, f, vol = 0.8, x = {}) => L_.push({ t, fil: `${EFF}${f.replace(/-\d+(-stark)?$/, '')}/${f}.m4a`, vol, ...x });
  const sag = (t, id) => { const k = KEY.find(x => x.startsWith(id)); if (!k) throw new Error('replik saknas: ' + id); MALIN.push([t, k, ROST_L[k]]); return t + ROST_L[k]; };
  const vicka = (t0, i, d = 0.7, g = 9, pip = 0.5) => { VICK.push([t0, i, d, g]); if (pip) lj(t0 + 0.05, `fagelunge-pip-${(VICK.length % 3) + 1}`, pip); };
  const vickV = (i, t) => VICK.reduce((s, [t0, j, d, g]) => s + (j === i && t > t0 && t < t0 + d ? g * RG * sin(2 * PI * 3.2 * (t - t0)) * sin(PI * (t - t0) / d) : 0), 0);
  const LYS = [[], [], []], lysV = (i, t) => LYS[i].reduce((s, [a, b]) => Math.max(s, pl(t, a, b, 0.2)), 0);   // skenet: [från, till]
  const iBo = (i, t, th = 0) => { const v = th + vickV(i, t); stallAgg(AGG[i], BOZ[i] - AA * sin(v), YB + AA * cos(v), v, { xd: BOX, lys: lysV(i, t) }); };   // står i boet, vickar kring sin botten
  // ägget på marken vid s (rullar utan att glida): svamparna som har landat är små kullar i dess väg
  const STN = [], BOING = [], aggMark = (z, t) => botten(z) + SVZ.reduce((s, zs, i) => s + (STN[i] && t >= STN[i].duns ? (0.75 * SVH[i] - SVJ[i]) * cos(PI / 2 * kl(Math.abs(z - zs) / 0.3)) ** 2 : 0), 0);
  const aggTh = s => -PI / 2 - PI * (s - A_) / HALV, aggH = v => Math.hypot(AA * cos(v), AB * sin(v));
  function aggLage(s, t, th = aggTh(s)) { const z = zAv(s), al = Math.max(-0.9, Math.min(0.9, Math.atan2(aggMark(z + 0.06, t) - aggMark(z - 0.06, t), 0.12))), h = aggH(th - al) - 0.07 * Math.min(1, Math.abs(al) / 0.3); return { z: z - sin(al) * h, y: aggMark(z, t) + cos(al) * h, th }; }   // 7 cm ner i backen: kullens målade kant ligger innanför bildens kant, annars svävar ägget
  const skA = skuggaF.clone(); skA.material = skuggaF.material.clone(); skA.scale.multiplyScalar(n_('ska', 0.5)); skA.visible = false; scen.add(skA); const SKA0 = skA.material.opacity;   // äggets markskugga (rosa dinons, förminskad): bara på plan mark
  const aggSk = (z, x = 0) => { const k = 1 - kl(botten(z) / 0.12); skA.visible = k > 0.02; skA.material.opacity = SKA0 * k; skA.renderOrder = skuggaF.renderOrder; skA.position.set(x, 0.004, z + 0.05); };
  const aggPa = (s, t, o = {}) => { const L = aggLage(s, t, aggTh(s) + (o.vick ?? 0)); stallAgg(HJ, L.z, L.y, L.th, o); aggSk(L.z); return L; };
  const ekv = (th, minst) => th + 2 * PI * Math.ceil((minst - th) / (2 * PI)), uppratt = th => 2 * PI * Math.floor((th - PI / 2) / (2 * PI));   // samma vinkel minst så stor (rullar moturs dit) · upprätt läge medurs om th

  // ================= Rosa dinon =================
  // går med fötterna planterade (ur avsnitt 5, dinon-vill-bada/film.js): bara vänd åt höger. BOT = markens höjd
  const BOT = z => botten(z), SVR = ['tail_01', 'tail3', 'tail4', 'tail_04'], RI = [...Array(kropp.geometry.attributes.position.count).keys()].filter(i => i % 3 === 0);
const vinkR = v => Math.atan2(v.z, -v.y), vridX = (n, a) => { const b = BEN[n], P = b.parent.getWorldQuaternion(new THREE.Quaternion()), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a); b.quaternion.premultiply(P.clone().invert().multiply(Q).multiply(P)); hel.updateMatrixWorld(true); };
const FOT_R = (() => { vila(); hel.rotation.set(0, 0, 0); stallPa(0, 0); return Object.fromEntries(BENEN.map(b => [b[2], VARLD(BEN[b[2]]).clone()])); })(), PER_R = 0.66;
function gaRosa(t, zf, x) { const v = Math.min(1, Math.abs(zf(t + 0.03) - zf(t - 0.03)) / 0.06 / 0.4); hel.position.y -= v * (0.02 + 0.008 * Math.cos(4 * PI * t / PER_R)); hel.updateMatrixWorld(true);
  for (const [o, n, f, p] of BENEN) { const q2 = t / PER_R + p, c = Math.floor(q2), del = q2 - c, F = FOT_R[f], plant = c => zf((c - p + 0.33) * PER_R), S_ = 0.66; let z = plant(c), l = 0, rull = 0; if (del > S_) { const u = (del - S_) / (1 - S_), z1 = plant(c + 1); l = 0.3 * Math.min(0.24, Math.abs(z1 - z)) * Math.sin(PI * u); rull = 0.35 * Math.sin(PI * u) * Math.min(1, Math.abs(z1 - z) / 0.2); z += (z1 - z) * mjukk(u); }
    const h = VARLD(BEN[o]).clone(), k0 = VARLD(BEN[n]).clone(), t0 = VARLD(BEN[f]).clone(), mz = Z0 + z + F.z, l1 = Math.hypot(k0.y - h.y, k0.z - h.z), l2 = Math.hypot(t0.y - k0.y, t0.z - k0.z), R_ = 0.985 * (l1 + l2), dz = mz - h.z; let my = F.y + l + BOT(z + F.z, x); if (Math.abs(dz) < R_) my = Math.max(my, h.y - Math.sqrt(R_ * R_ - dz * dz));   // når benet inte lyfter foten
    const d = new THREE.Vector3(0, my - h.y, dz), dist = Math.min(R_, Math.max(Math.abs(l1 - l2) + 1e-3, d.length())), alfa = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)))), sida = Math.sign(vinkR(k0.clone().sub(h)) - vinkR(t0.clone().sub(h))) || 1, kv = vinkR(d) + sida * alfa, a1 = -(kv - vinkR(k0.clone().sub(h)));
    vridX(o, a1); const k1 = VARLD(BEN[n]).clone(), t1 = VARLD(BEN[f]).clone(), a2 = -(vinkR(new THREE.Vector3(0, h.y + d.y / d.length() * dist, h.z + d.z / d.length() * dist).sub(k1)) - vinkR(t1.sub(k1))); vridX(n, a2); vridX(f, -(a1 + a2) + rull); } }
  const HB = 0.7, TF = n_('tf', 0.4), NPF = n_('np', 62), NPS = n_('nps', 35), TPF = 0.12, RSK = []; hel.traverse(o => { if (o.castShadow) RSK.push(o); });   // höften över marken · kroppen lutar 40 % av backen (korta ben, fötterna står nära varandra) · putt-posen: huvudet ner 62° på plan mark, 35° i backen (mätt med nosen())
  // P: z eller zf(t) (marken under kroppens mitt), nick (+ = nosen ner), vand (ansiktet mot kameran), sned, ner (kroppen sänks), vift, svUpp, luft (hopp, meter), fram (liten knuff framåt)
  function rosaP(t, P) { const z = P.zf ? P.zf(t) : P.z, x = P.x ?? 0, y0 = botten(z - 0.5), y1 = botten(z + 0.5), a0 = Math.atan2(y1 - y0, 1.0), a = TF * a0, kb = kl(a0 / 0.52), pw = P.putt ?? 0;
    vila(); hel.visible = true; hel.scale.setScalar(1); hel.rotation.order = 'YXZ'; hel.rotation.set((P.tip ?? 0) + pw * TPF * (1 - kb) - a, 0, 0);
    DEL((P.nick ?? 0) + pw * (NPF + (NPS - NPF) * kb), 38 - (P.vand ?? 12), P.sned ?? 0); vrid('chest', 1.6 * RG * sin(2 * PI * t / 3.1), 0, 0);
    SVR.forEach((n, i) => vrid(n, P.svUpp ?? 0, 6 * RG * sin(2 * PI * t / 2.3 - 0.6 * i) + (P.vift ?? 0) * 17 * RG * sin(2 * PI * 1.15 * t - 0.7 * i), 0));
    hel.position.set(x, (y0 + y1) / 2 + STA_Y * cos(a) + 0.5 * HB * sin(a) * Math.tan(a) - (P.ner ?? 0) + (P.luft ?? 0), z + (HB - STA_Y) * sin(a) + (P.fram ?? 0)); hel.updateMatrixWorld(true);
    if (!(P.luft > 0.01)) gaRosa(t, P.zf ?? (() => z), x);
    SKO ??= skuggaF.material.opacity; const sv_ = 1 - kl(Math.max(y0, y1) / 0.3); skuggaF.visible = sv_ > 0.02 && !(P.luft > 0.01); skuggaF.material.opacity = SKO * sv_; skuggaF.position.set(x, 0.004, z); for (const o of RSK) o.castShadow = y1 < 0.3; }
  let SKO; const utanRosa = () => { hel.visible = false; skuggaF.visible = false; };
  const nosV_ = () => { hel.updateMatrixWorld(true); kropp.skeleton.update(); let b = null; for (const i of RI) { kropp.getVertexPosition(i, w); w.applyMatrix4(kropp.matrixWorld); if (!b || w.z > b.z) b = w.clone(); } return b; };
  // hur långt bakom ägget hon står när nosen rör vid det: mätt på plan mark och i backen
  rosaP(0, { z: -9, putt: 1 }); const NF = nosen().clone(), DSF = NF.z + 9 + AA + 0.02, ZM = zAv(RAST[1] - 0.6); rosaP(0, { z: ZM, putt: 1 }); const NS = nosen().clone(), DSS = sAv(NS.z) - sAv(ZM) + AA + 0.02, LUT0 = lut(ZM);
  const nosTill = (zMal, P) => { let z = zMal - 1.0; for (let i = 0; i < 4; i++) { rosaP(0, { ...P, z }); z += zMal - nosen().z; } return z; };   // kroppens plats när nosen ska vara vid zMal i posen P
  // Nosen följer ägget i en putt. bakom() är mätt på plan mark och mitt i backen; där plan mark blir backe och över svampens hatt hamnade nosen under ägget, så att huvudet gömde det.
  // Tabell var 0,05 s: rättelsen av kroppens plats (mot bakom(sR)) och huvudets vinkel, så att nosen ligger 20 cm bakom äggets mitt och lika högt över marken som på plan mark, plus svampens puckel under ägget
  const NFEL = [], NFDBG = []; function nosFolj(t0, t1, sE, sR = sE, P = { vand: 14 }) { const n = Math.max(1, Math.ceil((t1 - t0) / 0.05)), R_ = []; let fel = 0, dn = 0;
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, s = sE(t), ze = zAv(s), tz = zAv(s - 0.2), ty = botten(tz) + NF.y + aggMark(ze, t) - botten(ze); let z = bakom(s), N;
      for (let k = 0; k < 30; k++) { rosaP(0, { ...P, z, putt: 1, nick: dn }); N = nosen(); z += 0.8 * (tz - N.z); dn = Math.max(-70, Math.min(20, dn + 55 * (N.y - ty))); }
      rosaP(0, { ...P, z, putt: 1, nick: dn }); N = nosen(); fel = Math.max(fel, Math.hypot(N.z - tz, N.y - ty)); R_.push([z - bakom(sR(t)), dn]); if (q.has('nfdbg')) NFDBG.push([+t.toFixed(2), +s.toFixed(2), Math.round(100 * (N.z - tz)), Math.round(100 * (N.y - ty)), Math.round(dn), Math.round(100 * (z - bakom(s))), Math.round(100 * (aggMark(ze, t) - botten(ze)))]); }
    NFEL.push([+t0.toFixed(1), Math.round(fel * 1000), Math.round(Math.min(...R_.map(r => r[1]))), Math.round(Math.max(...R_.map(r => r[1])))]);
    for (let v = 0; v < 2; v++) for (const j of [0, 1]) { const g = R_.map(r => r[j]); R_.forEach((r, i) => { let sm = 0, m = 0; for (let d = -2; d <= 2; d++) if (g[i + d] !== undefined) { sm += g[i + d]; m++; } r[j] = sm / m; }); }   // jämna ut: huvudet ska följa, inte rycka
    const ur = j => t => { const u = kl((t - t0) / (t1 - t0)) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i; return R_[i][j] + (R_[i + 1][j] - R_[i][j]) * f; }; return { dz: ur(0), dn: ur(1) }; }
  const bakom = s => { const z1 = zAv(s - DSF), k = kl((botten(z1 + 0.5) - botten(z1 - 0.5)) / Math.tan(LUT0)); return zAv(s - DSF - (DSS - DSF) * k); };   // kroppens plats när nosen är vid s
  const stegLjud = (zf, a, b, vol = 0.32) => { let n = 0; for (let t = a; t < b; t += 0.33) if (Math.abs(zf(t + 0.05) - zf(t - 0.05)) > 0.012) lj(t, `dino-steg-${n++ % 4 + 1}`, vol * (n % 2 ? 1 : 0.8)); };
  const blinka = (t, B) => { if (B.some(b => t > b && t < b + 0.13)) blink = 1; };

  // ================= Kritan ritar svamparna (verktyg/kritan-ritar.js, som avsnitt 4:s stenar) =================
  const SVX = 0.6, VSI = [0, 1, 2].map(i => { const J = TECK[`svamp${i + 1}`]; return { w: J.bild[0], h: J.bild[1], mitt: J.mitt, drag: [J.d, ...J.detaljer], href: MAPP + `bilder/svamp${i + 1}.png` }; }), VFARG = await linjeFargAv(VSI[1].href), LYFT = 1.25;
  function ritSvamp(i, a, rit) { const T_ = { in: [a, a + 0.55], rit: [a + 0.7, a + 0.7 + rit] }; T_.vanta = [T_.rit[1] + 0.12, T_.rit[1] + 0.6]; const f0 = T_.rit[1] + 0.3; T_.ut = [f0 + 0.3, f0 + 1.0];
    STN[i] = { T: T_, fyll: [f0, f0 + 0.5], fall: [f0 + 0.3, f0 + 0.72], duns: f0 + 0.72 }; lj(T_.rit[0], `krita-ritar-${i + 1}`, 1.2, { langd: rit + 0.2, loop: true, fade: 0.3 }); lj(f0, `tindra-${i + 1}`, 0.65);
    lj(STN[i].duns - 0.03, 'duns-1', 0.8); lj(STN[i].duns + 0.04, 'prassel-gras-1', 0.3, { langd: 0.7, fade: 0.35 }); return STN[i]; }
  const svikt = (i, t) => BOING.reduce((d, [t0, j, A]) => d + (j === i && t > t0 ? A * 1.5 * Math.exp(-6 * (t - t0)) * sin(11 * (t - t0)) : 0), 0);
  function svampar(t) { SV.forEach((m, i) => { const S = STN[i], u = S ? kl((t - S.fall[0]) / (S.fall[1] - S.fall[0])) : 0, e = S ? t - S.duns : -1; m.visible = !!S && t >= S.fyll[1]; const yb = botten(SVZ[i]) - SVJ[i] + LYFT * (1 - u * u), ps = i ? (SVX - kam.position.x) / -kam.position.x : 1;   // SVX: bakom rosa dinons ben, så att hon går förbi svampen och inte genom den
      if (i) m.position.copy(kam.position).addScaledVector(w.set(0, yb, SVZ[i]).sub(kam.position), ps); else m.position.set(SVX, yb, SVZ[i]);   // svamparna i backen ritas där de skulle synas på rosa dinons väg (som ägget), annars hänger de bredvid backen. Den på plan mark står på sitt riktiga djup, annars sjunker den under gräset sedd uppifrån
      const d = (e > 0 && e < 0.6 ? sin(PI * e / 0.3) * Math.exp(-5 * e) * 0.14 : 0) + svikt(i, t); m.scale.set((1 + 0.5 * d) * ps, (1 - d) * ps, 1); m.updateMatrixWorld(true); }); }
  function ritaKrita(t) { let h = ''; STN.forEach((S, i) => { if (t < S.T.in[0] || t > S.T.ut[1]) return; const V = VSI[i], A = stenAffin(0, SV[i], V), k = ritfart((t - S.T.rit[0]) / (S.T.rit[1] - S.T.rit[0])), M = `matrix(${A.m.map(x => x.toFixed(4)).join(' ')})`, f = (t - S.fyll[0]) / (S.fyll[1] - S.fyll[0]);
      const B = ritBana(V.drag, k, { t, farg: VFARG, attr: `fill="none" stroke="#000" stroke-width="${(KRITAN.BRED / A.s).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"` });
      if (f > 0 && f < 1) h += `<g transform="${M}">` + fyllMask('fs' + i, V.mitt[0], V.mitt[1], Math.hypot(V.w, V.h) / 2, f) + `<image href="${V.href}" width="${V.w}" height="${V.h}" preserveAspectRatio="none" clip-path="url(#fs${i})"/></g>`;
      if (k > 0 && f < 1) h += `<g opacity="${linjeOpacitet(Math.max(0, f)).toFixed(2)}"><g transform="${M}">${B.html}</g></g>`;
      const [tx, ty] = A.p([V.w, 0]), kr = kritaFas(t, S.T, { start: A.p(B.start), spets: A.p(B.spets), slut: A.p(B.slut), vanta: [tx + 150, Math.max(150, ty - 60)], s: KRITAN.SKALA_SCEN }); if (kr) h += kritaBild(kr.x, kr.y, kr); });
    if (TACK && t >= TACK.in[0] && t <= TACK.ut[1]) { const P = [n_('tx', 1180), n_('ty', 230)], kr = kritaFas(t, TACK, { start: P, spets: P, slut: P, vanta: P, s: KRITAN.SKALA_SCEN }); if (kr) h += kritaBild(kr.x, kr.y, kr); }
    return h; }

  // ================= Kamerorna =================
  const VID = K(1.85, -2.5, 4.95), HEL = K(2.5, -1.9, 6.3), SLUTT = K(n_('sy', 1.7), n_('sz', -2.5), n_('sh', 5.4)), BOK = K(BO.kant + 0.2, BO.z - 0.1, 2.0);
  const SC = [], MARKEN = [], NABBFEL = [], NKDBG = []; let TACK = null, T = 0, RING_T = 1e9, HEJ = 1e9;

  // ================= AKT 1: boet, ägget rullar iväg, två egna försök =================
  // 1. Rosa dinon kommer gående och får syn på boet högt uppe på sandkullen
  { const a = T, zf = bana([[a - 1.5, a + 2.6, -8.6, -6.0, rmp]]), b = a + 3.25; vicka(a + 1.3, 0, 0.6, 7, 0.3);
    SC.push({ a, b, kam: [[a, VID]], f: t => { rosaP(t, { zf, nick: -4 - 16 * R(t, a + 2.0, a + 2.9), vand: 12, vift: 0.4 }); UT.leende = 0.5; UT.forv = 0.6 * R(t, a + 2.5, a + 2.9); blinka(t, [a + 1.1]); iBo(0, t); } }); stegLjud(zf, a, a + 2.6); T = b; }
  // 2. Boet nära: tre ägg, ett vickar och piper
  { const a = T, m = sag(a + 0.8, 'a01'), b = m + 0.45; vicka(a + 0.25, 0, 0.7, 10); vicka(a + 1.35, 0, 0.7, 8, 0.4); vicka(m - 0.5, 0, 0.7, 12);
    SC.push({ a, b, kam: [[a, BOK]], f: t => { utanRosa(); iBo(0, t); } }); T = b; }
  // 3. Ägget vickar över kanten och rullar hela backen ner, fram till rosa dinons nos
  { const a = T, v0 = a + 0.15, h0 = a + 1.2, h1 = h0 + 0.75, sT = sAv(BO.vagg - 0.3), LT = aggLage(sT, 0), th1 = ekv(LT.th, 34 * RG + PI / 2), stopp = h1 + 3.0, sE = bana([[h1, stopp, sT, NERE]]), m = sag(h1 + 1.2, 'a02'), b = Math.max(m, stopp) + 0.3;
    lj(v0, 'fagelunge-pip-1', 0.5); lj(v0 + 0.7, 'fagelunge-pip-2', 0.5); lj(h1, 'rull-1', 0.5, { langd: 3.2, fade: 0.5 }); lj(h1 + 0.35, 'dinon-oj-1', 0.6);
    SC.push({ a, b, kam: [[a, BOK], [h1, SLUTT]], f: t => { rosaP(t, { z: -6.0, nick: -20 + 44 * R(t, h1 + 0.5, stopp), vand: 12 + 8 * R(t, stopp - 0.5, stopp + 0.3) }); UT.forv = 0.8 * pl(t, h1 - 0.3, stopp + 0.6, 0.3); UT.oppen = 0.5 * pl(t, h1 + 0.3, h1 + 1.0, 0.15); blinka(t, [stopp + 0.5]);
        if (t < h0) { const v = RG * (13 * sin(2 * PI * 1.7 * (t - v0)) * pl(t, v0, h0 - 0.1, 0.25) + 34 * R(t, h0 - 0.3, h0)); stallAgg(HJ, BOZ[0] - AA * sin(v), YB + AA * cos(v), v, { xd: BOX }); }
        else if (t < h1) { const u = (t - h0) / (h1 - h0), th = 34 * RG + (th1 - 34 * RG) * u; stallAgg(HJ, BOZ[0] - AA * sin(34 * RG) + (LT.z - BOZ[0] + AA * sin(34 * RG)) * u, YB + AA * cos(34 * RG) + (LT.y - YB - AA * cos(34 * RG)) * u + 0.42 * 4 * u * (1 - u), th, { xd: BOX * (1 - u) }); }
        else aggPa(sE(t), t); } }); T = b; }
  // 4. Ägget ligger ensamt i gräset och piper. Önskan: ägget vill hem till boet
  { const a = T, zR = bakom(NERE) - 0.22, m0 = a + 1.4, m = sag(m0, 'a03'), b = m + 0.8; const PIP4 = [a + 0.2, a + 0.8, m0 + 0.6, m + 0.15]; PIP4.forEach((t, i) => vicka(t, 9, 0.6, 0, i < 2 ? 0.55 : 0.4));   // önskan sägs ca 15 s in i filmen; ägget piper och vickar också medan repliken sägs
    const vk = t => RG * 7 * PIP4.reduce((v, p) => v + puls(t, p, 0.6) * sin(20 * (t - p)), 0);
    SC.push({ a, b, kam: [[a, K(0.8, zAv(NERE) - 0.75, 2.7)]], f: t => { const upp = pl(t, m0 + 1.5, m + 0.2, 0.35); rosaP(t, { z: zR, nick: 40 * R(t, a - 0.2, a + 0.5) - 56 * upp, vand: 14 - 6 * upp, sned: 9 * pl(t, a + 0.6, a + 1.7, 0.3) }); UT.forv = 0.4 * (1 - R(t, a + 0.9, a + 1.5)); UT.leende = 0.5 * R(t, m0, m0 + 0.6); ORO_ = 0; blinka(t, [a + 1.0, m - 0.4]); aggPa(NERE, t, { vick: vk(t) }); } }); T = b; }
  // 5. Första försöket: hon puttar, och ägget rullar i en båge och kommer tillbaka. Två gånger
  { const a = T, z0 = zAv(NERE), zR = bakom(NERE), n1 = a + 0.8, L1 = 2.5, n2 = n1 + L1 + 1.0, L2 = 3.1, slut = n2 + L2, m = sag(slut + 0.9, 'a04'), b = m + 0.5;
    const ogla = (u, rr) => { const f = 2 * PI * (1 - (1 - kl(u)) ** 1.8); return { x: -rr * (1 - cos(f)), z: z0 + rr * sin(f) + 0.5 * rr * sin(f / 2) ** 2, th: aggTh(NERE) - 2 * f, f }; };
    lj(n1, 'rull-1', 0.4, { langd: L1, fade: 0.5 }); lj(n2, 'rull-2', 0.4, { langd: L2, fade: 0.5 }); lj(n1 + L1 + 0.15, 'dinon-undrar-1', 0.6); lj(slut + 0.1, 'dinon-fniss-1', 0.65);
    SC.push({ a, b, kam: [[a, K(0.55, z0 - 0.35, 3.2, 0.3)]], f: t => { const O = t < n2 ? ogla((t - n1) / L1, 0.4) : ogla((t - n2) / L2, n_('rr2', 0.75)), sv = sin(O.f / 2) ** 2, knuff = puls(t, n1 - 0.3, 0.42) + puls(t, n2 - 0.3, 0.42), skr = R(t, slut, slut + 0.4);
        rosaP(t, { z: zR - 0.05, fram: 0.07 * knuff, putt: 1 - 0.5 * sv - 0.5 * skr, nick: 5 * knuff, vand: 12 + 44 * sv + 14 * skr, sned: 10 * pl(t, n1 + L1, n2 - 0.3, 0.25), vift: 0.9 * skr }); UT.forv = 0.6 * sv; UT.leende = Math.max(0.3, skr); UT.glad = 0.6 * pl(t, slut + 0.1, slut + 1.0, 0.2); blinka(t, [a + 0.3, n2 - 0.6]);
        stallAgg(HJ, O.z, aggH(O.th), O.th, { x: O.x }); aggSk(O.z, O.x); } }); T = b; }
  // 6. En liten puff i taget: två små puffar fram till kullens fot
  { const a = T, n = [a + 0.7, a + 3.3], sE = bana([[n[0], n[0] + 1.0, NERE, NERE + HALV, ut], [n[1], n[1] + 1.0, NERE + HALV, A_, ut]]), sR = bana([[n[0] - 0.4, n[0], NERE - 0.1, NERE], [n[0] + 0.6, n[0] + 1.9, NERE, NERE + HALV - 0.1, rmp], [n[1] - 0.4, n[1], NERE + HALV - 0.1, NERE + HALV], [n[1] + 0.6, n[1] + 1.9, NERE + HALV, A_ - 0.1, rmp]]), zf = t => bakom(sR(t)), m = sag(n[0] + 1.3, 'a05'), b = Math.max(m, n[1] + 2.0) + 0.5;
    n.forEach((t, i) => lj(t, `rull-${i + 1}`, 0.35, { langd: 1.0, fade: 0.3 })); stegLjud(zf, a, b);
    SC.push({ a, b, kam: [[a, K(0.9, zAv(NERE) + 0.45, 3.0)]], f: t => { const kn = puls(t, n[0] - 0.3, 0.4) + puls(t, n[1] - 0.3, 0.4); rosaP(t, { zf, putt: 1 - 0.3 * pl(t, n[0] + 0.2, n[0] + 0.7, 0.2) - 0.3 * pl(t, n[1] + 0.2, n[1] + 0.7, 0.2), nick: 5 * kn, vand: 14, vift: 0.5 }); UT.leende = 0.7; blinka(t, [n[0] + 1.6]); aggPa(sE(t), t); } }); T = b; }
  // 7. Andra försöket: hon puttar ägget uppför backen. Nästan uppe pustar hon ut, och ägget rullar ner mellan hennes ben
  { const a = T, UPP = RAST[2] + n_('upp', 0.5) * HALV, p0 = a + 0.5, p1 = p0 + 5.2, paus = p1 + 1.1, r1 = paus + 3.2, sE = bana([[p0, p1, A_, UPP, rmp], [paus, r1, UPP, NERE, u => mj(u ** 0.8)]]), sR = bana([[p0, p1, A_ - 0.1, UPP - 0.02, rmp]]),   /* UPP: nästan uppe vid boets kant, högre än den översta svampen sedan står */
    NJ = nosFolj(p0, p1, sE, sR, { vand: 12 }), pw = t => 1 - R(t, paus - 0.3, paus + 0.2), zf = t => bakom(sR(t)) + NJ.dz(t) * pw(t), m = sag(p1 + 0.15, 'a06'), b = Math.max(m, r1) + 0.9;
    lj(p0, 'rull-1', 0.3, { langd: 5.2, fade: 0.4 }); lj(p1 + 0.1, 'dinon-pust-1', 0.6); lj(paus, 'rull-2', 0.5, { langd: 3.2, fade: 0.5 }); lj(paus + 0.5, 'dinon-oj-1', 0.6); stegLjud(zf, p0, p1);
    SC.push({ a, b, kam: [[a, SLUTT]], f: t => { const vila_ = R(t, paus - 0.3, paus + 0.2), ner = R(t, paus + 0.4, paus + 1.0); /* nosen håller ägget tills hon pustar ut: då rullar det */ rosaP(t, { zf, putt: 1 - vila_ + 0.8 * ner, nick: NJ.dn(t) * (1 - vila_) + 4 * sin(2 * PI * 1.1 * t) * (1 - vila_) - 6 * vila_ * (1 - ner), vand: 12 + 50 * ner, ner: 0.03 * vila_ * (1 - ner) * (1 + sin(2 * PI * 1.3 * t)), svUpp: -0.1 * vila_ });
        UT.oppen = 0.5 * pl(t, p1 + 0.1, paus + 0.1, 0.2); UT.forv = 0.9 * pl(t, paus + 0.3, r1 + 0.6, 0.25); UT.ledsen = 0.5 * R(t, r1 + 0.3, r1 + 0.8); blinka(t, [p0 + 2.2, r1 + 0.5]); aggPa(sE(t), t, { xd: -0.45 * pl(t, paus + 0.1, r1 - 0.2, 0.35) }); } }); T = b; }   /* xd: ägget rullar förbi framför henne */
  // 8. Hon hänger med huvudet. Ägget piper
  { const a = T, zR = bakom(NERE) - 0.3, b = a + 3.0; lj(a + 0.4, 'dinon-ledsen-1', 0.6); vicka(a + 1.7, 9, 0.6, 0, 0.5); const vk = t => RG * 7 * puls(t, a + 1.7, 0.6) * sin(20 * (t - a - 1.7));
    SC.push({ a, b, kam: [[a, K(0.85, zAv(NERE) - 0.7, 2.9)]], f: t => { rosaP(t, { z: zR, nick: 26 - 8 * R(t, a + 1.9, a + 2.4), vand: 16, ner: 0.04, svUpp: -0.12 }); UT.ledsen = 0.8 * (1 - 0.5 * R(t, a + 1.9, a + 2.5)); blinka(t, [a + 0.9, a + 2.3]); aggPa(NERE, t, { vick: vk(t) }); } }); T = b; }

  // ================= AKT 2: kritan ritar tre svampar som tar emot ägget =================
  // En runda: kritan ritar svampen i, den dunsar ner i backen. Hon puttar ägget över svampen, släpper, ägget rullar tillbaka och svampen tar emot (boing)
  function runda(i, sF, sNos, id1, id2, { nara = false, hem = false } = {}) { const a = T, S = ritSvamp(i, a + 0.4, 2.3), m1 = sag(S.T.rit[0] + 1.0, id1), g0 = Math.max(S.duns + 0.7, m1 + 0.3), p0 = g0 + 1.0, sT = RAST[i] + HALV, p1 = p0 + 1.0 + 1.1 * (sT - sF), b0 = p1 + 0.35, b1 = b0 + 1.2, r0 = b0 + 0.45, r1 = r0 + 0.62;   // ägget rullar tillbaka så fort nosen släpper, inte efter en väntan i backen
    const sE = bana([[p0, p1, sF, sT, rmp], [r0, r1, sT, RAST[i], inn]]), sR = bana([[g0, p0, sNos, sF, rmp], [p0, p1, sF, sT, rmp], [b0, b1, sT, sT - 0.95, rmp]]), NJ = nosFolj(p0, p1, sE, sR), pw = t => R(t, p0 - 0.25, p0 + 0.1) * (1 - R(t, b0 - 0.1, b0 + 0.3)), zf = t => bakom(sR(t)) + NJ.dz(t) * pw(t), m2 = id2 ? sag(r1 + 0.9, id2) : r1 + 1.0; let b = m2 + 0.6;
    BOING.push([r1, i, 0.26]); lj(r1, `boing-${i + 1}`, 0.5); lj(p0, 'rull-1', 0.3, { langd: p1 - p0, fade: 0.4 }); lj(r0, 'rull-2', 0.4, { langd: 0.6, fade: 0.2 }); lj(b0 + 0.1, 'dinon-pust-2', 0.5); lj(r1 + 0.25, 'dinon-glad-1', 0.6); lj(r1 + 1.0, 'dinon-pust-1', 0.5); stegLjud(zf, g0, b1);
    const kams = [[a, SLUTT]]; let c0 = 1e9, c1 = 1e9, cs = 1e9;   // samma utsnitt i alla tre rundorna (inget hoppklipp mellan dem): hela rosa dinon i bild medan kritan ritar, och boet till höger
    if (nara) { const fangst = nara === 'fangst'; c0 = fangst ? r1 + 0.55 : m2 + 0.3; c1 = fangst ? m2 + 0.8 : c0 + 3.0; b = c1; const L = aggLage(RAST[i], 1e6); kams.push([c0, K(L.y + (fangst ? n_('ny0', 0.45) : 0.3), L.z - (fangst ? n_('nz0', 0.7) : 0.35), fangst ? n_('nh0', 2.4) : 1.7)]);   // 'fangst': närbild direkt när svampen stoppat ägget, medan repliken sägs. Annars: närbild efter repliken, ägget piper och hon svarar
      if (!fangst) { cs = c0; vicka(c0 + 0.5, 9, 0.6, 0, 0.55); lj(c0 + 1.5, 'dinon-hej-1', 0.6); } }
    const studs = t => t > r1 ? 0.07 * Math.exp(-7 * (t - r1)) * Math.abs(sin(10 * (t - r1))) : 0, vk = t => RG * 8 * puls(t, cs + 0.5, 0.6) * sin(20 * (t - cs - 0.5));
    SC.push({ a, b, kam: kams, f: t => { const tittar = pl(t, S.T.in[0] + 0.2, S.duns + 0.4, 0.4), putt = pw(t), tog = R(t, r1, r1 + 0.3), svar = pl(t, cs + 1.4, cs + 2.5, 0.25), vilar = R(t, r1 + 0.7, r1 + 1.5) * (t < cs ? 1 : 0), pust = puls(t, r1 + 0.9, 1.1);
        rosaP(t, { zf, putt, nick: NJ.dn(t) * putt + 8 * (1 - putt) - 24 * tittar + 3 * putt * sin(2 * PI * 1.1 * t) - 6 * R(t, b0, b1) + 10 * tog + 8 * svar + 12 * pust, vand: 14 + 6 * tog + 10 * svar, ner: 0.06 * vilar + 0.03 * pust, vift: 0.9 * tog * (1 - 0.6 * vilar), sned: 8 * svar + 5 * vilar });
        UT.forv = 0.5 * tittar + 0.7 * pl(t, b1, r1 + 0.2, 0.15); UT.leende = Math.max(0.3 * tittar, tog); UT.glad = 0.5 * pl(t, r1 + 0.2, r1 + 1.2, 0.2); UT.oppen = 0.4 * svar; blinka(t, [S.T.rit[0] + 0.9, p0 + 1.2, r1 + 1.25, r1 + 1.38, r1 + 1.51, r1 + 2.6]); aggPa(sE(t) + studs(t), t, { vick: vk(t) }); } });
    T = b; return sT - 0.95; }
  let nos = runda(0, NERE, NERE - 0.3, 'b01', 'b02', { nara: 'fangst' });
  nos = runda(1, RAST[0], nos, 'b03', 'b04', { nara: true });
  nos = runda(2, RAST[1], nos, 'b05', null);
  // 9. Sista biten: hon puttar ägget från den översta svampen till kanten och lyfter det över med nosen. Hemma!
  const HEMS = TS + 0.02;
  { const a = T, g0 = a + 0.3, p0 = g0 + 1.0, p1 = p0 + 1.3, k1 = p1 + 0.85, LT = aggLage(TS, 1e6), thH = uppratt(LT.th), sR = bana([[g0, p0, nos, RAST[2], rmp], [p0, p1, RAST[2], HEMS, rmp]]), sE = bana([[p0, p1, RAST[2], TS, rmp]]), NJ = nosFolj(p0, p1, sE, sR), pw = t => R(t, p0 - 0.25, p0 + 0.1) * (1 - R(t, p1 - 0.1, p1 + 0.35)), zf = t => bakom(sR(t)) + NJ.dz(t) * pw(t), m = sag(k1 + 0.8, 'b06'), h = [m + 0.3, m + 1.15], m2 = sag(h[1] + 0.9, 'b07'), b = m2 + 1.0; TACK = { in: [h[1] + 0.1, h[1] + 0.7], rit: [h[1] + 0.7, h[1] + 0.7], vanta: [h[1] + 0.7, h[1] + 1.0], ut: [m2 + 0.25, m2 + 0.95] };   // kritan kommer in och svajar medan hon tackas, och flyger ut igen
    lj(p0, 'rull-1', 0.3, { langd: 1.3, fade: 0.3 }); lj(p1 + 0.05, 'swoosh-1', 0.3); lj(k1, 'landa-mjuk-1', 0.6); lj(k1 + 0.3, 'dinon-glad-2', 0.7); vicka(k1 + 0.35, 0, 0.6, 8, 0.5); stegLjud(zf, g0, p1); h.forEach((t, i) => { lj(t, `dino-hopp-${i + 1}`, 0.4); lj(t + 0.5, `dino-landa-${i + 1}`, 0.4); });
    SC.push({ a, b, kam: [[a, K(1.75, -1.35, 3.7)]], f: t => { const lyft = R(t, p1 - 0.1, p1 + 0.35), glad = R(t, k1, k1 + 0.3), tack = R(t, h[1] + 0.9, h[1] + 1.4), hp = 0.2 * (puls(t, h[0], 0.5) + puls(t, h[1], 0.5));
        rosaP(t, { zf, putt: pw(t), nick: NJ.dn(t) * pw(t) + 8 - 34 * lyft * (1 - 0.6 * R(t, k1 + 0.2, k1 + 0.8)) - 8 * tack, vand: 14 + 22 * tack, vift: 1.2 * glad, luft: hp, ner: 0.05 * (puls(t, h[0] - 0.3, 0.3) + puls(t, h[1] - 0.3, 0.3)) }); UT.leende = Math.max(0.4, glad); UT.glad = 0.9 * pl(t, k1 + 0.1, h[1] + 0.8, 0.2); UT.oppen = 0.4 * pl(t, k1 + 0.2, k1 + 0.9, 0.15); blinka(t, [a + 0.4, m2 - 0.3]);
        if (t < p1) aggPa(sE(t), t); else if (t < k1) { const u = (t - p1) / (k1 - p1); stallAgg(HJ, LT.z + (BOZ[0] - LT.z) * u, LT.y + (YB + AA - LT.y) * u + n_('bage', 0.36) * 4 * u * (1 - u), LT.th + (thH - LT.th) * u, { xd: BOX * u }); } else iBo(0, t, thH); } }); T = b; }

  // ================= AKT 3: mamman kommer hem =================
  const SV0 = bakom(HEMS), NED = RAST[0] + 0.15, MZ = BO.z + 0.3, MY = BO.golv - 0.08, MROT = -PI * 0.86;   // NED: dit rosa dinon backar · mammans plats i boet
  // 10. En skugga med vingar glider över gräset
  { const a = T, m = sag(a + 1.2, 'c01'), b = Math.max(m, a + 4.4) + 0.4, hojd = 7; lj(a + 0.3, 'vingflax-1', 0.3); lj(a + 2.3, 'vingflax-2', 0.3); lj(a + 0.2, 'sus-1', 0.25, { langd: 4, fade: 1 });
    SC.push({ a, b, kam: [[a, K(0.7, n_('skz', -2.9), 5.6, 0.5)]], f: t => { const u = (t - a) / 4.4, zs = 2.5 - 12.5 * u; flygFlax(t, w2.set(n_('skx', -0.5), 0, zs).addScaledVector(SOL_OFF, hojd / SOL_OFF.y), PI, { styrka: 0.3 }); rosaP(t, { z: SV0, nick: 6 + 14 * pl(t, a + 0.9, a + 2.6, 0.4) - 30 * R(t, a + 2.8, a + 3.6), vand: 30 + 20 * pl(t, a + 0.9, a + 2.6, 0.4) }); UT.forv = 0.7 * R(t, a + 0.9, a + 1.3); blinka(t, [a + 0.5]); iBo(0, t); }, skugga: 1 }); T = b; }
  // 11. En stor flygödla mot himlen, snett mot kameran: hela vingbredden och ansiktet syns, och hon växer i bild
  { const a = T, m = sag(a + 0.9, 'c02'), b = Math.max(m, a + 4.2) + 0.4; lj(a + 0.6, 'vingflax-3', 0.35); lj(a + 2.6, 'vingflax-1', 0.35); [0, 1, 2].forEach(i => vicka(a + 0.12 + 0.14 * i, i, 0.6, 8, i === 1 ? 0.4 : 0));   // äggen vickar och piper: de känner igen henne
    SC.push({ a, b, kam: [[a, K(n_('hy', 4.0), 0.2, 4.9, -0.2)]], f: t => { const u = (t - a) / (b - a); utanRosa(); iBo(0, t); flygFlax(t, w2.set(3.2 - 4.0 * u, 5.4 - 0.9 * u, 3.2 - 4.4 * u), -PI + 0.75, { bank: 0.1, styrka: 0.6 }); } }); T = b; }   // från höger, som skuggan och landningen
  // 12. Mamman landar i boet med två långsamma vingslag. Rosa dinon står redan nedanför (hon gick ner medan himlen visades) och tar två steg bakåt för att se bättre
  { const a = T, TN = 3.6, LM_ = new THREE.Vector3(MX, MY + F.MARK_Y * FS, MZ), LS = LM_.clone().add(new THREE.Vector3(1.5, 3.2, 6.5)), sR = bana([[a + 0.9, a + 2.3, NED + 0.45, NED, rmp]]), zf = t => bakom(sR(t)), m = sag(a + TN + 1.0, 'c03'), b = m + 2.1;   // efter repliken: mamman vänder sig mot rosa dinon och ler, rosa dinon ler och viftar tillbaka. Först sedan räknar hon
    lj(m + 0.7, 'dinon-glad-1', 0.5); lj(a + 0.4, 'vingflax-2', 0.45); lj(a + 2.4, 'vingflax-4', 0.5); lj(a + TN, 'landa-mjuk-2', 0.6); stegLjud(zf, a + 0.9, a + 2.3, 0.25); [0, 1, 2].forEach(i => vicka(a + TN + 0.5 + 0.25 * i, i, 0.6, 7, i ? 0 : 0.4));
    SC.push({ a, b, kam: [[a, HEL]], f: t => { landa(t - a, LS, LM_, MROT, TN); const hej = pl(t, m + 0.15, m + 1.9, 0.45); if (hej > 0) { F.vrid('huvud', 0.1 + n_('hn', 0.25) * hej, n_('hv', 0.35) * hej, 0); F.mun({ le: 1, oppen: 0.35 * hej }); F.ogon(t > m + 1.0 && t < m + 1.13 ? 0.08 : 1, hej); }
        rosaP(t, { zf, nick: -18 - 8 * R(t, a + 3.0, a + 4.2), vand: 10, vift: 1.0 * R(t, m + 0.6, m + 1.2) }); UT.forv = 0.8 * R(t, a + 0.3, a + 0.8) * (1 - R(t, m + 0.3, m + 0.9)); UT.leende = 0.7 * R(t, m + 0.4, m + 1.0); UT.oppen = 0.4 * pl(t, a + 3.4, a + 4.6, 0.2); blinka(t, [a + 2.0, a + 5.2]); [0, 1, 2].forEach(i => iBo(i, t)); }, alla: 1 }); T = b; }
  // 13. Mamman rör vid varje ägg och räknar: en, två, tre
  { const a = T, m0 = a + 1.0, ord = [m0 + 1.7, m0 + 2.9, m0 + 4.1], m = sag(m0, 'c04'), m2 = sag(m + 0.7, 'c05'), b = m2 + 0.9, nudd = ord.map(t => t - 0.15), L13 = [0.3, 0.2, n_('l3', 0.1)], NK = BOZ.map((z, i) => i < 2 ? nabbTill(z, YB + 2 * AA + 0.04, { z: MZ, y: MY, rot: MROT, luta: 0.22 + L13[i] }) : { nick: n_('n3', 1.3), vand: n_('v3', 0.2), fel: 0 }); NKDBG.push(...NK);   // det tredje ägget ligger intill hennes fötter: näbben når det inte utan att huvudet vrids runt, så hon nickar ner mot det NABBFEL.push(...NK.map(n => n.fel));   // näbben rör vid varje ägg i tur och ordning, siffran står kvar tills nästa kommer
    ord.forEach((t, i) => { LYS[i].push([t - 0.1, m2 + 0.4]); MARKEN.push({ t0: t - 0.25, t1: i < 2 ? ord[i + 1] - 0.6 : m2 + 0.3, siffra: String(i + 1), tilt: [-5, 4, -4][i] }); lj(t - 0.05, 'pop-4', 0.35); vicka(t, i, 0.5, i < 2 ? 8 : 12, 0.3); }); [0, 1, 2].forEach(i => vicka(m + 0.75 + 0.12 * i, i, 0.9, 9, i === 1 ? 0.5 : 0));
    SC.push({ a, b, kam: [[a, K(3.5, 1.3, 4.2)]], f: t => { const k = nudd.map(n => puls(t, n - 0.25, 0.8)), nu = k[0] + k[1] + k[2], alla = R(t, m + 0.7, m + 1.1), ser = 0.15 * R(t, a + 0.25, a + 0.85);   /* ser: hon tittar ner på äggen innan repliken börjar */ rosaP(t, { z: bakom(NED), nick: -20, vand: 10 }); [0, 1, 2].forEach(i => iBo(i, t));
        flygSta(MZ, MY, MROT, { luta: 0.22 + k[0] * L13[0] + k[1] * L13[1] + k[2] * L13[2], nick: (0.3 + ser) * (1 - nu) + k[0] * NK[0].nick + k[1] * NK[1].nick + k[2] * NK[2].nick - 0.3 * alla, vand: 0.1 * (1 - nu) + k[0] * NK[0].vand + k[1] * NK[1].vand + k[2] * NK[2].vand, le: 0.6 + 0.4 * alla, glad: alla, blunda: t > a + 0.5 && t < a + 0.63 }); }, alla: 1 }); T = b; }
  // 14. Mamman lägger sig till rätta över boet. Rosa dinon står kvar i backen
  { const a = T, m = sag(a + 2.0, 'c06'), b = m + 0.8; lj(a + 0.9, 'fjader-prassel-1', 0.3);
    SC.push({ a, b, kam: [[a, HEL]], f: t => { const s = R(t, a + 0.3, a + 1.7); flygSta(MZ + (MSZ - MZ) * s, MY - 0.42 * s, MROT, { nick: 0.3 - 0.1 * s, le: 0.8, glad: 0.6 * R(t, a + 1.6, a + 2.2), blunda: t > a + 2.6 && t < a + 2.73 }); rosaP(t, { z: bakom(NED), nick: -20 + 10 * R(t, a + 2.2, a + 3.2), vand: 12 }); UT.leende = 0.5 * (1 - R(t, a + 2.2, a + 3.0)); blinka(t, [a + 1.2]); [0, 1, 2].forEach(i => iBo(i, t)); }, alla: 1 }); T = b; }
  const MSZ = MZ - n_('msz', 0.2), MSITT = { y: MY - 0.42, nick: 0.2, le: 0.8 };   /* MSZ: hon makar sig mot boets mitt när hon lägger sig, så att vingspetsen inte hänger utanför kanten */
  const UTE = K(n_('uy', 2.25), -1.25, n_('uh', 5.1)), NARA2 = K(n_('ny', 3.0), -0.3, n_('nh', 3.4));   // UTE: mammans kam och rosa dinons fötter i bild · NARA2: näbb mot nos
  // 15. Den ledsna stunden: nu behövs hon inte längre
  { const a = T, zR = bakom(NED) - n_('lz', 0.3); rosaP(0, { z: zR, nick: 14 }); const O = ogonMitt().clone(), m = sag(a + 3.0, 'c07'), b = m + 1.9; lj(a + 0.9, 'dinon-ledsen-2', 0.6);
    SC.push({ a, b, kam: [[a, K(O.y - 0.1, O.z + 0.15, 2.0)]], f: t => { const upp = pl(t, a + 1.8, a + 3.4, 0.4); rosaP(t, { z: zR, nick: 6 + 24 * R(t, a + 0.3, a + 1.3) * (1 - upp) - 14 * upp + n_('lsj', 0) * R(t, m, m + 1.0), vand: 22, ner: 0.03 * R(t, m, m + 1.2), svUpp: -0.14 });   /* huvudet stannar ovanför svampens hatt (lsj: extra sänkning efter repliken, 0) */ UT.ledsen = R(t, a + 0.3, a + 1.2); VAT_ = 0.6 * R(t, m - 0.5, m + 0.6); blinka(t, [a + 1.5, m + 1.2]); flygSta(MSZ, MSITT.y, MROT, MSITT); [0, 1, 2].forEach(i => iBo(i, t)); }, alla: 1 }); T = b; }
  // 16. PIP! Ägget hoppar över kanten igen, och den översta svampen tar emot
  { const a = T, h0 = a + 1.5, h1 = h0 + 0.75, sT = sAv(BO.vagg - 0.3), LT = aggLage(sT, 1e6), th1 = ekv(LT.th, 34 * RG + PI / 2), r1 = h1 + 0.75, sE = bana([[h1, r1, sT, RAST[2], inn]]), m = sag(r1 + 0.9, 'c08'), b = m + 0.6;
    lj(a + 0.3, 'fagelunge-pip-1', 0.6); lj(a + 0.9, 'fagelunge-pip-3', 0.6); lj(h1, 'rull-2', 0.4, { langd: 0.7, fade: 0.2 }); BOING.push([r1, 2, 0.16]); lj(r1, 'boing-3', 0.5); lj(r1 + 0.3, 'dinon-oj-1', 0.5); lj(r1 + 1.55, 'fagelunge-pip-2', 0.5); lj(r1 + 2.95, 'fagelunge-pip-1', 0.5);
    SC.push({ a, b, kam: [[a, UTE]], f: t => { rosaP(t, { z: bakom(NED), nick: 10 - 30 * R(t, a + 0.4, a + 0.9) + 14 * R(t, h1, r1 + 0.3), vand: 14, vift: 1.1 * R(t, r1 + 0.8, r1 + 1.6) }); UT.ledsen = 0.6 * (1 - R(t, a + 0.3, a + 0.7)); UT.forv = 0.8 * R(t, a + 0.4, a + 0.8) * (1 - 0.6 * R(t, r1 + 0.6, r1 + 1.2)); UT.leende = R(t, r1 + 0.6, r1 + 1.2); blinka(t, [r1 + 0.5]);
        flygSta(MSZ, MSITT.y, MROT, { ...MSITT, nick: 0.2 + 0.3 * R(t, h0, h1) + 0.05 * sin(2 * PI * 0.5 * (t - r1)) * pl(t, r1 + 0.8, b, 0.6), vand: 0.3 * R(t, h0 + 0.2, h1 + 0.3), lut: 0.07 * sin(2 * PI * 0.4 * (t - r1)) * pl(t, r1 + 0.8, b, 0.6), stor: 1 + 0.25 * pl(t, h0, r1 + 0.5, 0.15), oppen: 0.5 * pl(t, h0 + 0.1, r1 + 0.6, 0.15), glad: 0.5 * R(t, r1 + 1.2, r1 + 1.8), blunda: t > r1 + 2.2 && t < r1 + 2.33 }); iBo(1, t); iBo(2, t); const studs = t > r1 ? 0.06 * Math.exp(-7 * (t - r1)) * Math.abs(sin(10 * (t - r1))) : 0;
        if (t < h0) { const v = RG * (13 * sin(2 * PI * 1.7 * (t - a - 0.2)) * pl(t, a + 0.2, h0 - 0.1, 0.25) + 34 * R(t, h0 - 0.3, h0)); stallAgg(HJ, BOZ[0] - AA * sin(v), YB + AA * cos(v), v, { xd: BOX }); }
        else if (t < h1) { const u = (t - h0) / (h1 - h0), v0 = 34 * RG; stallAgg(HJ, BOZ[0] - AA * sin(v0) + (LT.z - BOZ[0] + AA * sin(v0)) * u, YB + AA * cos(v0) + (LT.y - YB - AA * cos(v0)) * u + 0.42 * 4 * u * (1 - u), v0 + (th1 - v0) * u, { xd: BOX * (1 - u) }); }
        else aggPa(sE(t) + studs, t, { vick: RG * 9 * (puls(t, r1 + 1.5, 0.7) * sin(20 * (t - r1 - 1.5)) + puls(t, r1 + 2.9, 0.7) * sin(20 * (t - r1 - 2.9))) }); }, alla: 1 }); T = b; }
  // 17. Rosa dinon går upp och puttar hem ägget en gång till. Nos mot skal, och mamman sänker näbben mot hennes nos
  const NPOS = { nick: 32, vand: 20 }, ZUPPE = nosTill(BOZ[0] - 0.42, NPOS), NUPPE = nosen().clone(), LNOS = n_('lnos', 0.4), MNOS = nabbTill(NUPPE.z + 0.04, NUPPE.y + 0.08, { z: MSZ, y: MSITT.y, rot: MROT, luta: 0.22 + LNOS }); NABBFEL.push(MNOS.fel);   // nosen strax till vänster om ägget, över boets kant
  { const a = T, g0 = a + 0.3, p0 = g0 + 1.3, p1 = p0 + 1.3, k1 = p1 + 0.85, n0 = k1 + 0.5, n1 = n0 + 1.2, LT = aggLage(TS, 1e6), thH = uppratt(LT.th), sR = bana([[g0, p0, NED, RAST[2], rmp], [p0, p1, RAST[2], HEMS, rmp]]), sE = bana([[p0, p1, RAST[2], TS, rmp]]), NJ = nosFolj(p0, p1, sE, sR), pw = t => R(t, p0 - 0.25, p0 + 0.1) * (1 - R(t, p1 - 0.1, p1 + 0.35)), zf = t => bakom(sR(t)) + NJ.dz(t) * pw(t) + (ZUPPE - bakom(HEMS)) * rmp(kl((t - n0) / (n1 - n0))), m = sag(n1 + 1.1, 'c09'), b = m + 0.8;
    lj(p0, 'rull-1', 0.3, { langd: 1.3, fade: 0.3 }); lj(p1 + 0.05, 'swoosh-1', 0.3); lj(k1, 'landa-mjuk-1', 0.6); vicka(n1 + 0.2, 0, 0.7, 8, 0.55); lj(n1 + 0.5, 'dinon-glad-1', 0.6); stegLjud(zf, g0, n1);
    SC.push({ a, b, kam: [[a, UTE], [n0, NARA2]], f: t => { const lyft = R(t, p1 - 0.1, p1 + 0.35) * (1 - R(t, k1 + 0.1, k1 + 0.5)), nara = R(t, n0, n1), mh = R(t, n1 + 0.1, n1 + 1.0), foljer = 1 - R(t, k1 + 0.3, k1 + 0.9), hemma = pl(t, k1 + 0.1, n0 + 0.6, 0.25);   /* foljer: mamman ser på ägget hela vägen hem (samma pose som bilden före slutar i), hemma: hon blir glad när det landar */
        rosaP(t, { zf, putt: pw(t), nick: NJ.dn(t) * pw(t) + 8 - 34 * lyft + 24 * nara, vand: 14 + 6 * nara, vift: 0.8 * nara }); UT.leende = Math.max(0.4, nara); UT.glad = 0.7 * R(t, n1 + 0.9, n1 + 1.4); blinka(t, [a + 0.5, n0 + 0.2]);
        flygSta(MSZ, MSITT.y, MROT, { ...MSITT, luta: 0.22 + LNOS * mh, nick: (0.3 + 0.2 * foljer - 0.12 * R(t, p0, p1) * foljer) * (1 - mh) + MNOS.nick * mh, vand: 0.3 * foljer * (1 - 0.5 * R(t, p0, p1)) * (1 - mh) + MNOS.vand * mh, le: 0.8 + 0.2 * Math.max(mh, hemma), oppen: 0.3 * pl(t, k1, k1 + 0.7, 0.15), glad: Math.max(0.8 * R(t, n1 + 1.0, n1 + 1.5), 0.7 * hemma * (1 - mh)), blunda: t > a + 0.9 && t < a + 1.03 }); iBo(1, t); iBo(2, t);
        if (t < p1) aggPa(sE(t), t); else if (t < k1) { const u = (t - p1) / (k1 - p1); stallAgg(HJ, LT.z + (BOZ[0] - LT.z) * u, LT.y + (YB + AA - LT.y) * u + n_('bage', 0.36) * 4 * u * (1 - u), LT.th + (thH - LT.th) * u, { xd: BOX * u }); } else iBo(0, t, thH); }, alla: 1 }); T = b; }
  // 18. Skrattet: alla tre äggen vickar, och mamman breder ut vingarna som ett staket
  { const a = T, kl2 = a + 1.9, m = sag(a + 1.0, 'c10'), b = Math.max(m, kl2 + 1.6) + 0.9; for (let k = 0; k < 4; k++) [0, 1, 2].forEach(i => vicka(a + 0.35 + 0.9 * k + 0.24 * i, i, 0.8, 15, k % 2 === 0 && i === 1 ? 0.5 : 0)); lj(a + 0.9, 'dinon-fniss-2', 0.7); lj(kl2 + 0.2, 'vingflax-3', 0.35);
    SC.push({ a, b, kam: [[a, K(BO.kant + n_('ey', 0), BO.z - n_('ez', 0.3), n_('eh', 1.8))], [kl2, K(2.95, 0.1, 5.5)]], f: t => { const ut_ = R(t, kl2 + 0.1, kl2 + 1.0),   // först nära: tre ägg som vickar, sedan vingarna som ett staket
         fn = pl(t, a + 0.8, b - 0.3, 0.3); rosaP(t, { z: ZUPPE, nick: 6 + 5 * sin(2 * PI * 1.6 * t) * fn, vand: 26, vift: 1.2 }); UT.leende = 1; UT.glad = 0.9 * fn; blinka(t, [a + 0.3]);
        flygSta(MZ + 0.15, MY - 0.2, -PI / 2, { nick: 0.25, le: 1, glad: Math.max(0.75, fn), vik: [0.9 + (0.12 - 0.9) * ut_ + 0.05 * sin(2 * PI * 0.8 * t) * ut_, 0.9 + (0.05 - 0.9) * ut_, 0.45 * (1 - ut_), 0.8 * (1 - ut_)] }); [0, 1, 2].forEach(i => iBo(i, t)); }, alla: 1 }); T = b; }
  // 19. Hej då: rosa dinon vickar på huvud och svans, mamman vinkar med vingarna. Kritringen sluter sig
  { const a = T, m = sag(a + 0.9, 'c11'), b0 = m + 0.3; HEJ = a; RING_T = b0; T = b0 + 3.2 + 0.6; const v = t => sin(2 * PI * 0.95 * t), hop = [a + 1.0, a + 1.65], vink = t => pl(t, a + 2.0, a + 4.4, 0.4); lj(a + 1.0, 'dinon-hej-2', 0.6); lj(a + 2.2, 'vingflax-1', 0.3); hop.forEach((t, i) => { lj(t, `dino-hopp-${i + 1}`, 0.35); lj(t + 0.45, `dino-landa-${i + 1}`, 0.35); });   // rosa dinon hoppar två gånger på sitt hej då, mamman vinkar med vingen på sitt
    SC.push({ a, b: T, kam: [[a, K(2.95, 0.1, 5.5)]], f: t => { const k = R(t, a + 0.3, a + 0.8); rosaP(t, { z: ZUPPE, nick: 2, vand: 26 + 10 * k, sned: 15 * v(t - a) * k, vift: 0.6 + 0.6 * k, luft: 0.16 * (puls(t, hop[0], 0.45) + puls(t, hop[1], 0.45)), ner: 0.04 * (puls(t, hop[0] - 0.25, 0.25) + puls(t, hop[1] - 0.25, 0.25)) }); UT.leende = 1; UT.glad = 0.5 * k; blinka(t, [a + 0.2, a + 3.4]);
        flygSta(MZ + 0.15, MY - 0.2, -PI / 2, { nick: 0.2, lut: 0.1 * v(t - a - 0.3) * k, le: 1, glad: 0.5 * k, vik: [0.12 + 0.12 * (0.5 + 0.5 * sin(2 * PI * 0.55 * (t - a))) * k + 0.4 * (0.5 - 0.5 * cos(2 * PI * 1.1 * (t - a - 2.0))) * vink(t), 0.05, 0, 0] }); [0, 1, 2].forEach(i => iBo(i, t)); }, alla: 1 }); }

  // ================= En bildruta =================
  let ORO_ = 0, VAT_ = 0; const TEXT_ = Object.fromEntries((await (await fetch(MAPP + 'rost.txt')).text()).split('\n').filter(Boolean).map(l => { const m = l.match(/^(\S+)\s+\[[^\]]*\]\s*(.*)$/); return [m[1], m[2]]; }));
  const scVid = t => SC.find(s => t >= s.a && t < s.b) ?? SC.at(-1);
  function figurer(t) { const s = scVid(t), k = s.kam.findLast(k => t >= k[0] - 1e-6)[1]; for (const n in UT) UT[n] = 0; blink = 0; ORO_ = VAT_ = 0;
    Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: true, KLASE_SVEP_POS: -1 });
    kam.position.copy(k.p); kam.lookAt(k.m); kam.clearViewOffset(); kam.updateMatrixWorld(); FG.visible = false; hel.visible = true; skuggaF.visible = false; skA.visible = false; for (const E of AGG) E.g.visible = false;
    djup(KULLE, NOLL, 1.7); djup(RAND, NOLL, -0.95); svampar(t); if (!s.alla) { iBo(1, t); iBo(2, t); } s.f(t); if (FG.visible) F.syns(kam); return [s, k]; }
  const SKINN = []; scen.traverse(o => { if (o.isSkinnedMesh) SKINN.push(o); });
  window.seek = async t => { const [s, k] = figurer(t); sol.position.set(0, 0, k.m.z).addScaledVector(SOL_OFF, 3); F.kropp.castShadow = !!s.skugga; sol.target.position.set(0, 0, k.m.z); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort(); for (const g of GOM) if (g) g.visible = false;
    scen.updateMatrixWorld(); for (const m of SKINN) m.skeleton.update();   // three uppdaterar skelettet en gång per bildruta i skuggpasset; utan skugga (i backen) ritas annars kroppen med förra bildens ben
    r.render(scen, kam); ctx.clearRect(0, 0, W, H); if (hel.visible) ansikte();
    let h = ritaKrita(t); for (const M of MARKEN) if (t > M.t0 - 0.3 && t < M.t1) h += klistermarke(t, { x: 170, y: 170, d: 190, ...M });
    const e = t - RING_T; if (e >= 0) { const A = tillBild(ogonMitt()), B = tillBild(mammaHuvud()), RH = Math.max(150, Math.hypot(A[0] - B[0], A[1] - B[1]) / 2 + n_('rh', 190)), rr = e < 1.7 ? 1400 + (880 - 1400) * mj(e / 1.0) : e < 2.8 ? 880 + (RH - 880) * mj((e - 1.7) / 0.6) : RH * (1 - mj((e - 2.8) / 0.4)), cx =   // ringen stannar runt båda ansiktena
       960 + ((A[0] + B[0]) / 2 - 960) * mj((e - 1.5) / 0.7), cy = 540 + ((A[1] + B[1]) / 2 - n_('rc', 60) - 540) * mj((e - 1.5) / 0.7);
      const ring = 'M' + Array.from({ length: 361 }, (_, j) => { const a = j / 360 * 2 * PI, q2 = rr * (1 + 0.007 * sin(3 * a + t * 0.5) + 0.008 * sin(5 * a - t * 0.4)); return `${(cx + q2 * cos(a)).toFixed(1)} ${(cy + q2 * sin(a)).toFixed(1)}`; }).join('L') + 'Z';
      h += `<path d="M-50 -50H1970V1130H-50Z ${rr > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>` + (rr > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, rr / 4).toFixed(1)}" stroke-linejoin="round"/>` : ''); }
    if (q.has('text')) { const M = MALIN.find(([a, , l]) => t >= a && t < a + l), tx = M && TEXT_[M[1]]; if (tx) h += `<text x="960" y="1030" font-family="Fredoka" font-weight="600" font-size="44" text-anchor="middle" fill="#fffdf6" stroke="#3a2c28" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${tx}</text>`; }
    ov.innerHTML = h; };

  // ================= Ljudet =================
  { const MU = 'assets/ljud/musik/dino/', add = o => L_.push(o); add({ t: 0.5, fil: MU + 'dino-badd.m4a', vol: 0.2, langd: HEJ - 0.5, loop: true, fadeIn: 2, fade: 1.5 }); add({ t: HEJ, fil: MU + 'dino-slut.m4a', vol: 0.45, langd: T - HEJ, fadeIn: 0.8, fade: 1.5 });
    add({ t: 0, fil: EFF + 'dino-natur/dino-natur-1.m4a', vol: 0.1, langd: RING_T + 1.5, loop: true, fadeIn: 1, fade: 1.5 });
    if (q.has('rost')) for (const [t, id] of MALIN) add({ t, fil: `produktion/da2/dinon-och-flygdinon/rost/${id}.m4a`, vol: 2.5 }); }
  window.DURATION = T; window.LJUD = L_.filter(c => c.t < T && c.vol > 0.001).sort((a, b) => a.t - b.t);
  const cm = v => Math.round(100 * v); window.FILM = { figurer, SC }; window.DBG = x => eval(x);
  const NOSPROV = {}; for (const nk of [0, 30, 50, 70, 90]) for (const tp of [0, 0.15, 0.3]) { rosaP(0, { z: -9, nick: nk, tip: tp }); const N = nosen(); NOSPROV[`${nk}/${tp}`] = [cm(N.z + 9), cm(N.y)]; }
  for (const nk of [10, 25, 40, 55]) { const z = nosTill(BOZ[0] - 0.42, { nick: nk, vand: 20 }), N = nosen(); NOSPROV['uppe' + nk] = [cm(z), cm(N.y)]; }
  window.TIDER = { nabbfel: NABBFEL, nk: NKDBG, nfdbg: NFDBG, nosfolj: NFEL, skinn: SKINN.length, nosprov: NOSPROV, langd: +T.toFixed(2), scener: SC.map((s, i) => [i + 1, +s.a.toFixed(2), +s.b.toFixed(2)]), repliker: MALIN.map(([t, id, l]) => [id, +t.toFixed(2), +(t + l).toFixed(2)]),
    matt: { STA_Y: cm(STA_Y), nos_plan: [cm(NF.z + 9), cm(NF.y)], nos_backe_over_mark: cm(NS.y - botten(NS.z)), nos_uppe: [cm(NUPPE.z), cm(NUPPE.y)], zuppe: cm(ZUPPE), DSF: cm(DSF), DSS: cm(DSS), lut_grader: Math.round(LUT0 / RG), HALV: cm(HALV), ZT: cm(ZT), A: cm(A_), RAST: RAST.map(cm), TS: cm(TS), topp_s: cm(TAB.at(-1)[1]), bo: Object.fromEntries(Object.entries(BO).map(([k, v]) => [k, cm(v)])), svampar_z: SVZ.map(cm), mamma_MARK_Y: cm(F.MARK_Y * FS), sol: SOL_OFF.toArray().map(v => +v.toFixed(1)), FOT_R: Object.fromEntries(Object.entries(FOT_R).map(([k, v]) => [k, [cm(v.x), cm(v.y), cm(v.z)]])) } };
}
