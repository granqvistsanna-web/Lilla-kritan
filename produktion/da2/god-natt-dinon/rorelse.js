// Rörelsen, ögonen och titeln ur avsnitt 2 (../dinon-sitter-fast/film.js, kopierat 2026-12-24, avsnittets fil ändras aldrig). Läggs in före film.js av index.html.
// Ändrat här: ingen grop (lilla dinons skugga ligger alltid på marken). Blocket som öppnas nedan stängs sist i film.js.
{
const Z0 = -9, PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, Z0 + z);
const R = (t, a, b) => mjukk((t - a) / (b - a)), pl = (t, a, b, r = 0.2) => R(t, a, a + r) * (1 - R(t, b - r, b)), puls = (t, a, d) => t > a && t < a + d ? Math.sin(PI * (t - a) / d) : 0;
let VAT = 0, ORO = 0;   // rosa dinons blanka ögon och oroliga bryn (0–1)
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
// Gången och springet (Sanna 24/12: "small dino walking and running animation"). Fötterna som förut (IK: foten står still på marken medan kroppen går över den), men nu är kroppen med.
// Gång: knäna böjs, kroppen gungar två gånger per varv, huvudet nickar emot och foten rullar av. Spring (spr): bakbenen skjuter ifrån ihop, hon svävar, frambenen tar emot; ryggen vaggar som en gunghäst, halsen håller huvudet stilla och svansen slår efter.
const GANG = { duty: 0.58, lyft: 0.1, ner: 0.03 }, SPR_L = { duty: 0.3, lyft: 0.12, ner: 0.012 }, sprFas = f => (/^rear/.test(f) ? 0 : 0.5) + (/R$/.test(f) ? 0.06 : 0);
function gaFot(t, zf, per, rot, x = 0, spr = 0) { const L = LILLA, G = spr ? SPR_L : GANG, v = Math.abs(zf(t + 0.03) - zf(t - 0.03)) / 0.06, ut = mjukk(v / (spr ? 0.7 : 0.3)), cr = Math.cos(rot), sr = Math.sin(rot), var_ = t / per, fi = var_ - Math.floor(var_), fas = 2 * PI * var_, sving = {};
  const mal = (f, p0) => { const p = spr ? sprFas(f) : p0, q2 = var_ + p, n = Math.floor(q2), del = q2 - n, F = L.FOT0[f], plant = c => zf((c - p + G.duty / 2) * per); let z, l = 0; sving[f] = 0;
    if (del < G.duty) z = plant(n); else { const u = (del - G.duty) / (1 - G.duty), a0 = plant(n), b0 = plant(n + 1); z = a0 + (b0 - a0) * mjukk(u); l = G.lyft * LS * Math.sin(PI * u) ** 0.8 * Math.min(1, Math.abs(b0 - a0) / 0.2); sving[f] = Math.sin(PI * u) * Math.cos(PI * u) * Math.min(1, Math.abs(b0 - a0) / 0.2); }
    return naNer(f, new THREE.Vector3(x + F.x * cr + F.z * sr, F.y + l, Z0 + z - F.x * sr + F.z * cr)); }, rull = f => 0.9 * (sving[f] ?? 0) - L.grp.rotation.x;   // foten rullar av med hälen upp och sätts ner med tån lite upp
  const gung = spr ? 0.075 * (0.5 - 0.5 * Math.cos(4 * PI * (fi - 0.12))) : 0.016 * (1 + Math.sin(2 * fas + 0.6)), nos = spr ? -0.1 * Math.sin(2 * PI * (fi - 0.07)) : 0.022 * Math.sin(2 * fas + 2.2);   // nos < 0: nosen upp
  L.grp.rotation.x += nos * ut; L.grp.updateMatrixWorld(true); vridL('hips', 0, 0, 0.012 * ut * Math.sin(fas));
  for (let k = 0; k < 2; k++) { lillaIK(mal, rull); L.grp.position.y -= Math.min(...L.BEN_L.map(([, , , ta]) => VARLD(L.B[ta]).y - L.FOT0[ta].y)); } L.grp.position.y += (gung - G.ner) * LS * ut; L.grp.updateMatrixWorld(true); lillaIK(mal, rull); if (!spr) lillaSula(0);
  return { ut, fas, gn: spr ? ut * (0.085 * Math.sin(2 * PI * (fi - 0.12)) + 0.03 * Math.sin(4 * PI * (fi - 0.2))) : 0.075 * ut * Math.sin(2 * fas - 0.5), svx: i => spr ? 0.17 * ut * Math.sin(2 * PI * (fi - 0.2) - 0.5 * i) : 0.03 * ut * Math.sin(2 * fas - 1 - 0.5 * i), svy: i => (spr ? 0.05 : 0.15) * ut * Math.sin(fas - 0.6 * i) }; }
const stegLjud = (zf, a, b, per, vol = 0.4) => { let n = 0; for (let t = Math.ceil(a / (per / 2)) * per / 2; t < b; t += per / 2) if (Math.abs(zf(t + 0.03) - zf(t - 0.03)) / 0.06 > 0.25) lj(t, `dino-steg-liten-${n++ % 4 + 1}`, vol); };

const BENR = [['frontLeg.L_01', 'frontLwr.L', 'frontToe.L'], ['frontLeg.R_01', 'frontLwr.R', 'frontToe.R'], ['rearLeg.L_01', 'rearHorselink.L', 'rearToe.L'], ['rearLwr.R', 'rearHorselink.R', 'rearToe.R']], SVR = ['tail_01', 'tail3', 'tail4', 'tail_04'], SVL = ['tail_01', 'tail2', 'tail3', 'tail4', 'tail_05'];
// E (scenens tillägg): huk, tip (nos ner +, upp −, rad), ner (kroppen lägre, bara när gropens kant gömmer den), nick, sned, vift, vand (ansiktet mot kameran), hals (lilla dinons hals framåt med huvudet rakt), fot (ett framben lyfts), spring (cykler), sv (springets vikt)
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
  const gn = G_ ? G_.gn : 0; vridL('neck_01', 0.5 * ((E.nick ?? 0) * RG + gn + 0.12 * huk + k.hal) + (E.hals ?? 0), 0, 0); vridL('neck1', 0.5 * ((E.nick ?? 0) * RG + gn + 0.12 * huk + k.hal) - 0.9 * (E.hals ?? 0), (E.vand ?? 0) * RG, 0);
  SVL.forEach((n, i) => vridL(n, k.sva + (E.svUpp ?? 0) + (G_ ? G_.svx(i) : 0), 0.07 * Math.sin(2 * PI * t / 2.1 - 0.6 * i) + (E.vift ?? 0) * 0.22 * Math.sin(2 * PI * 1.35 * t - 0.6 * i) + (G_ ? G_.svy(i) : 0), 0));
  L.grp.updateMatrixWorld(true); L.skugga.position.set(k.x, 0.004, Z0 + k.z); L.skugga.rotation.z = k.rot; }
// blicken: [t, mål(), vikt] – målen glider över i varandra på 0,45 s, siktningen görs en gång
function blick(t, B, sik) { if (!B?.length) return; const i = B.findLastIndex(b => t >= b[0]); if (i < 0) return; const c = B[i], p = B[i - 1], m = p || c[0] > 0 ? mjukk((t - c[0]) / 0.6) : 1, mc = c[1]?.(t), mp = p?.[1]?.(t);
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
function blankaR(t) { if (Math.max(VAT, ORO) < 0.02 || UT.glad > 0.5 || blink > 0.5) return; for (const k of OGON) { const [p, n] = varld(k), y = yta(p, n, AV.b * S, AV.h * S), f = n.clone().normalize().dot(kam.position.clone().sub(p).normalize()); if (!y.synlig || f < 0.05) continue; const h = 1 - 0.3 * UT.ledsen, rv = Math.hypot(...y.v);
  if (VAT > 0.02) { ctx.save(); ellips(y, 0, -(1 - h), 1, h); ctx.clip(); ctx.globalAlpha = 0.75 * VAT * mjukk((f + 0.1) / 0.3); ctx.fillStyle = '#bfe3f6'; ctx.beginPath(); ctx.ellipse(y.c[0], y.c[1] + rv * (1.3 - 0.3 * VAT + 0.04 * Math.sin(9 * t)), rv * 1.1, rv * 0.5, 0, 0, 2 * PI); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = Math.max(VAT, ORO) * mjukk(Math.min(1, Math.max(0, (f - 0.2) / 0.25))); ctx.strokeStyle = '#a8325c'; ctx.lineWidth = Math.max(2, rv * 0.17); ctx.lineCap = 'round'; const s = proj(nosen())[0] > y.c[0] ? 1 : -1, by = y.c[1] - rv * 1.6; ctx.beginPath(); ctx.moveTo(y.c[0] - s * rv * 0.75, by + rv * 0.32); ctx.quadraticCurveTo(y.c[0], by, y.c[0] + s * rv * 0.6, by - rv * 0.3); ctx.stroke(); ctx.restore(); } }
const popK = (u, m, d) => u >= 1 ? 1 : m * Math.sin(Math.min(u, 1) * PI * 0.62) / Math.sin(PI * 0.62) - (u > 0.6 ? d * (u - 0.6) / 0.4 : 0);
function titel(t) { const [cx, cy0] = tillBild(TP), cy = cy0 - 20 - 260 * mjukk((t - NER[0] - 0.2) / 1.0); let h = [[-760, -250, 1.0], [690, -190, 0.8], [-610, 330, 0.7], [760, 360, 0.9]].slice(0, window.DALEN ? 3 : 4).map(([mx, my, k], j) => `<g transform="translate(${(cx + mx + 14 * t * (j % 2 ? -1 : 1)).toFixed(1)} ${(cy + my).toFixed(1)}) scale(${k})" fill="#FFFDF6" opacity="0.38"><ellipse cx="0" cy="10" rx="150" ry="42"/><circle cx="-55" cy="-8" r="48"/><circle cx="20" cy="-26" r="62"/><circle cx="85" cy="0" r="40"/></g>`).join('') + `<g font-family="Fredoka" font-weight="700" font-size="${FS}" text-anchor="middle">`;
  BOK.forEach((b, i) => { const u = (t - POP0 - i * POPD) / 0.32; if (u > 0) h += `<g transform="translate(${(cx + b.x).toFixed(1)} ${(cy + 50 + 14 * Math.sin(PI * (t / 0.72 - 0.18 * i))).toFixed(1)}) rotate(${(3 * Math.sin(PI * (t / 1.44 - 0.2 * i))).toFixed(2)}) scale(${Math.max(0, popK(u, 1.18, 0.18)).toFixed(3)})"><text fill="#C8364A" stroke="#FFFDF6" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${b.c}</text></g>`; });
  const u = (t - POP_U) / 0.32; if (u > 0) h += `<g transform="translate(${cx.toFixed(1)} ${(cy + 50 + FS * 0.72).toFixed(1)}) scale(${Math.max(0, popK(u, 1.12, 0.12)).toFixed(3)})"><text font-size="92" fill="#FFFDF6" stroke="#C8364A" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${UNDER}</text></g>`; return h + '</g>'; }
