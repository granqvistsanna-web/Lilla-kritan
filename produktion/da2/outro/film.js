// Dinolands outro: prenumerera-kortet, 6,7 s, lika långt och lika starkt som ../../youtube/prenumerera/prenumerera.mp4, så att det kan bytas rakt av.
// Kritringen öppnar sig, kritan klottrar knappen i himlen medan rosa dinon tittar på, hon skuttar och puttar på den med huvudet, klockan ringer, kritringen sluts runt hennes ansikte.
// Körs sist i ../dinon-sitter-fast/bas.html:s modul. Hon tittar åt +z (höger i bild), kameran står på −x. Sökvägar räknas från ../stenar-till-frukten/ (basens <base>).
{ const PI = Math.PI, sin = Math.sin, kl = x => Math.min(1, Math.max(0, x)), R = (t, a, b) => mjukk(kl((t - a) / (b - a))), lp = (a, b, k) => a + (b - a) * k;
  const ORD = q.has('en') ? 'Subscribe' : q.has('de') ? 'Abonnieren' : q.has('pl') ? 'Subskrybuj' : 'Prenumerera';
  const LANGD = 6.7, ROD = '#C8364A', T = { in: [0.5, 0.95], rit: [0.95, 2.0], vanta: [2.0, 2.8], ut: [99, 100] }, KLOCKA = 2.4, HUK = 2.55, SATS = 2.85, LUFT = 0.6, PUTT = SATS + LUFT / 2, RING = [4.3, 5.4, 5.75, 6.25];   // samma ring-tider som det vanliga kortet

  // avsnitt 1:s saker göms: palmen, stenarna, trollsländan, lilla dinon. Ängen, kullarna och himlen är kvar
  const GOM = [...KORT, window.KLASE_KORT, ...KORT_SKUGGOR, ...FLER.flatMap(F => [F.m, F.sk]), TROLL?.grupp, LILLA?.grp, LILLA?.skugga];
  for (const o of scen.children) if (o.isSprite && Math.abs(o.position.x) < 1.6 && Math.abs(o.position.z) < 1.4) o.visible = false;   // ingen tuva där hon hoppar
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 30 }); sol.shadow.camera.updateProjectionMatrix();

  // kameran står still: ängen nederst, mycket himmel för knappen
  const HOJD = 3.3, MITT = new THREE.Vector3(0, 1.44, 1.05); kam.clearViewOffset(); kam.position.copy(MITT).add(new THREE.Vector3(-HOJD / (2 * Math.tan(15 * RG)), 0, 0)); kam.lookAt(MITT); kam.updateMatrixWorld(true);
  const PXM = 1080 / HOJD, varldFran = ([x, y]) => new THREE.Vector3(0, MITT.y - (y - 540) / PXM, MITT.z + (x - 960) / PXM);   // bildpunkt -> hennes plan (x = 0)

  // ---- rosa dinon ----
  const nickSkutt = -42, SO = skuggaF.material.opacity;
  function dino(t, luft) { for (const k in UT) UT[k] = 0;
    const upp = R(t, HUK, SATS + 0.1) * (1 - R(t, SATS + LUFT, SATS + LUFT + 0.35)), kam_ = R(t, SATS + LUFT + 0.05, SATS + LUFT + 0.5), titt = R(t, 0.7, 1.0) * (1 - R(t, HUK - 0.1, HUK + 0.15)), glad = kam_ * (1 - R(t, 4.35, 4.5)) + R(t, 5.35, 5.5);
    vila(); DEL(nickSkutt * upp + 3 * sin(2 * PI * t / 3.1), 14 - 52 * kam_ + 16 * upp, 10 * kam_ * sin(2 * PI * 0.8 * (t - SATS - LUFT)) * (1 - R(t, 4.9, 5.4)));
    ['tail_01', 'tail3', 'tail4', 'tail_04'].forEach((n, i) => vrid(n, 0, RG * ((6 + 8 * kam_) * sin(2 * PI * 0.95 * t - 0.6 * i)), 0));
    stallPa(0, 0); if (titt > 0.01) sikta(varldFran(KRITPUNKT(t)).add(new THREE.Vector3(-0.7, 0, 0)), 0.8 * titt);
    const huk = Math.max(R(t, HUK, HUK + 0.2) * (1 - R(t, SATS - 0.08, SATS)), R(t, SATS + LUFT - 0.02, SATS + LUFT + 0.08) * (1 - R(t, SATS + LUFT + 0.08, SATS + LUFT + 0.3)));
    hel.scale.set(1 + 0.03 * huk, 1 - 0.07 * huk, 1 + 0.03 * huk); hel.updateMatrixWorld(true); hel.position.y -= lagstaSula(); hel.position.y += luft; hel.updateMatrixWorld(true);
    skuggaF.visible = true; skuggaF.position.set(0, 0.003, 0); skuggaF.material.opacity = SO * (1 - 0.5 * luft / 0.4);
    UT.leende = 0.6 + 0.4 * kam_; UT.forv = 0.7 * titt * R(t, 1.9, 2.1); UT.glad = glad > 0.5 ? 1 : 0; blink = t > 0.62 && t < 0.74 || t > 4.6 && t < 4.72 ? 1 : 0; }
  // ---- knappen: klottret i himlen, sedan vit kant och mjuk skugga som introts titel ----
  const mc = document.createElement('canvas').getContext('2d'), PX = 128, bredd = s => { mc.font = `700 ${PX}px Fredoka`; return mc.measureText(s).width; };
  await document.fonts.load('700 128px Fredoka', ORD);
  const TW = bredd(ORD), BW = TW + 140, CX = 880, CY = 280, HH = 58, LIN = 50, KANT_ = 32;
  const DRAG = [(() => { const x0 = -BW / 2, st = 23, n = Math.ceil(BW / st), p = []; for (let i = 0; i <= n; i++) { const x = x0 + i * st, j = 9 * sin(i * 2.3), r = 26 * (1 - Math.sqrt(kl(Math.min(x - x0, -x0 - x) / 75)));
    p.push(i % 2 ? [CX + x + j / 2, CY + HH - r + 5 * Math.cos(i * 0.7)] : [CX + x + j / 2 - 26, CY - HH + r + 5 * sin(i * 0.9)]); } return 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L'); })()];
  const ATTR = `fill="none" stroke="${ROD}" stroke-width="${LIN}" stroke-linecap="round" stroke-linejoin="round"`, ritK = t => ritfart((t - T.rit[0]) / (T.rit[1] - T.rit[0])), BANA = (k, t) => ritBana(DRAG, k, { t, farg: ROD, attr: ATTR, rund: 0.012, under: { farg: ROD, k: 0.9, op: 0.85, blur: 0.03 } });
  const VANTA = [CX + BW / 2 + 260, CY + 330], KLP = [CX + BW / 2 + 158, CY - 96];   // kritans väntplats, klockans fäste
  function kritan(t, B) { return kritaFas(t, T, { start: B.start, spets: B.spets, slut: B.slut, vanta: VANTA, s: 0.42 }); }
  function KRITPUNKT(t) { const k = kritan(t, BANA(ritK(t), t)); return k ? [Math.min(1500, Math.max(k.x, 980)), k.y] : [1400, 200]; }   // dit hon tittar, aldrig bakåt över sig själv
  const D = _mat(DRAG, 0.012)[0].d, streck = (f, b) => `<path d="${D}" fill="none" stroke="${f}" stroke-width="${b.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let ax = 0; const TECKEN = [...ORD].map((c, i) => { const till = bredd(ORD.slice(0, i + 1)), x = -TW / 2 + (ax + till) / 2; ax = till; return { c, x, t0: T.rit[1] + i * 0.035 }; });
  const over = (u, o = 1.7) => { u = kl(u) - 1; return 1 + (o + 1) * u ** 3 + o * u * u; };
  const KL = await (await fetch('../outro/bilder/matt.json')).json(), KLH = 215, KLS = KLH / KL.h;
  function knapp(t, B) { const klar = t >= T.rit[1], e = t - PUTT, g = e > 0 ? Math.exp(-e * 4.5) * sin(e * 13) : 0, tu = klar ? over((t - T.rit[1]) / 0.32, 1.4) : 0;
    const ord = TECKEN.filter(o => t > o.t0).map(o => { const k = (t - o.t0) / 0.38; return `<text transform="translate(${o.x.toFixed(1)} ${(PX * 0.35 + 30 * (1 - R(k, 0, 1))).toFixed(1)}) translate(0 -45) scale(${Math.max(0.01, over(k)).toFixed(3)}) translate(0 45)" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${PX}" fill="#fff">${o.c}</text>`; }).join('');
    // puttar hon på den far den upp lite och gungar tillbaka
    const kn = `<g transform="translate(0 ${(-30 * g).toFixed(2)}) rotate(${(-2.2 * g).toFixed(2)} ${CX} ${CY})">${klar ? `<g filter="url(#osk)">${streck('#fff', LIN + KANT_ * tu)}</g>` : ''}${B.html}<g transform="translate(${CX} ${CY})">${ord}</g></g>`;
    const ku = (t - KLOCKA) / 0.4, sv = e > 0.03 ? 20 * Math.exp(-(e - 0.03) * 2.2) * sin((e - 0.03) * 15) : 0;   // klockan hänger i öglan och svänger
    const klo = ku > 0 ? `<g filter="url(#osk)"><image href="../outro/bilder/klocka.png" width="${KL.w}" height="${KL.h}" transform="translate(${KLP[0]} ${KLP[1]}) rotate(${sv.toFixed(2)}) scale(${(KLS * Math.max(0.01, over(ku))).toFixed(4)}) translate(${-KL.w / 2} 0)"/></g>` : '';
    return `<defs><filter id="osk" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#7a2a3a" flood-opacity=".28"/></filter></defs>${kn}${klo}`; }
  // skuttet är så högt att huvudet precis når knappens underkant: mätt i hennes pose på toppen
  let HOPP = 0; const luften = t => { const u = (t - SATS) / LUFT; return u > 0 && u < 1 ? HOPP * 4 * u * (1 - u) : 0; };
  { dino(PUTT, 0); const v = new THREE.Vector3(); let m = 0, z = 0; kropp.skeleton.update(); for (let i = 0; i < kropp.geometry.attributes.position.count; i++) { kropp.getVertexPosition(i, v); v.applyMatrix4(kropp.matrixWorld); if (v.y > m) { m = v.y; z = v.z; } }
    HOPP = varldFran([0, CY + HH + LIN / 2 + KANT_ / 2]).y - m; window.TIDER = { hopp: HOPP, huvudtopp: tillBild(new THREE.Vector3(0, m, z)), nos: tillBild(nosen()), knapp: [CX - BW / 2, CX + BW / 2] }; }

  window.seek = async t => { Object.assign(window, { BAR: 0, BAR_KLASE: 0, BAR_S: 1, KAST: -1, PALM_GUNG: 0, KLASE_GUNG: 0, KLASE_AT: false, KLASE_BORT: true, KLASE_SVEP_POS: -1, FAGLAR_T: t });
    dino(t, luften(t)); sol.position.set(0, 0, MITT.z).addScaledVector(SOL_OFF, 3); sol.target.position.set(0, 0, MITT.z); sol.target.updateMatrixWorld(); scen.onBeforeRender = () => {}; vandKort(); for (const g of GOM) if (g) g.visible = false;
    scen.updateMatrixWorld(); kropp.skeleton.update(); r.render(scen, kam); ctx.clearRect(0, 0, W, H); ansikte();
    const B = BANA(ritK(t), t), K = kritan(t, B); let h = knapp(t, B) + (K ? kritaBild(K.x, K.y, K) : '');
    // kritringen (Dinolands: nästan rund): öppnar sig på henne, sluts runt hennes ansikte
    const [i0, i1, i2, i3] = RING, O = tillBild(ogonMitt()), rr = t < 0.7 ? 1400 * R(t, 0, 0.7) : t < i0 ? 1400 : t < i2 ? lp(1400, 250, R(t, i0, i1)) : lp(250, 0, R(t, i2, i3)), [cx, cy] = t < 0.7 ? [760, 600] : [O[0], O[1] + 25];
    if (rr < 1400) { const ring = 'M' + Array.from({ length: 361 }, (_, j) => { const a = j / 360 * 2 * PI, q2 = rr * (1 + 0.007 * sin(3 * a + t * 0.5) + 0.008 * sin(5 * a - t * 0.4)); return `${(cx + q2 * Math.cos(a)).toFixed(1)} ${(cy + q2 * sin(a)).toFixed(1)}`; }).join('L') + 'Z';
      h += `<path d="M-50 -50H1970V1130H-50Z ${rr > 1 ? ring : ''}" fill="#101010" fill-rule="evenodd"/>` + (rr > 1 ? `<path d="${ring}" fill="none" stroke="#fff8e0" stroke-width="${Math.min(14, rr / 4).toFixed(1)}" stroke-linejoin="round"/>` : ''); }
    ov.innerHTML = h; };
  const E = 'assets/ljud/effekter/', l = (t, namn, vol, langd) => ({ t, fil: `${E}${namn.replace(/-\d+$/, '')}/${namn}.m4a`, vol, ...(langd ? { langd, fade: 0.2 } : {}) });
  window.DURATION = LANGD; window.LJUD = [l(T.in[0], 'swoosh-1', 0.5, 0.5), l(T.rit[0], 'krita-ritar-1', 0.8, T.rit[1] - T.rit[0]), l(T.rit[1], 'tindra-1', 0.6), l(KLOCKA, 'pop-2', 0.6), l(SATS, 'dino-hopp-1', 0.35), l(PUTT, 'ringklocka-1', 0.55, 1.2), l(SATS + LUFT, 'dino-landa-1', 0.35), l(SATS + LUFT + 0.35, 'dinon-glad-1', 0.6)];
}
