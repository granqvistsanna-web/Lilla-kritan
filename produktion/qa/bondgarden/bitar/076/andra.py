import re
E='/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/'
f=E+'scener/boken/boken.js'; s=open(f).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
# kattungarna: jämna avstånd
r("ku1: [0.8, 0.14],   //","ku1: [0.78, 0.14],   // QA 26/12: jämna avstånd (förut 0,8 och 0,92, den grå stod över den brunas svans)\n  //")
r("ku2: [0.92, 0.2], ku3","ku2: [0.93, 0.2], ku3")
r("[v3(0.95, 0.17, 0.85), v3(0.95, 0.13, 0.15), 20]","[v3(0.935, 0.17, 0.85), v3(0.935, 0.13, 0.15), 22]")
# tittut: ner på marken bakom balen
r("[[GOM_X, LYFT_GOM, BALZ], [UT_X, LYFT_GOM * 0.6, BALZ]], 'trav');","[[GOM_X, LYFT_GOM, BALZ], [BAL2.x - BALW / 2 + 0.05, 0.01, BALZ], [UT_X, 0, BALZ]], 'trav');   // QA 26/12: ner på marken bakom balen (förut hängde den i luften bredvid)")
r("[[UT_X, LYFT_GOM * 0.6, BALZ], [UT_X, 0.03, BAL2.z + 0.07]","[[UT_X, 0, BALZ], [UT_X, 0.03, BAL2.z + 0.07]")
r("st.sitt = mjuk((t - S('v2') + 0.3) / 0.6)","st.sitt = mjuk((t - S('v2') - 0.25) / 0.6)")
# hunden: tredje kastet, pinnen först
r("vag(H3, S24 + KAST.spring, S24 + 2.2,","vag(H3, S24 + 1.4, S24 + 2.9,")
r("const TRAGPLATS = [P3[0] - HMX + 0.1,","const TRAGPLATS = [P3[0] - HMX + 0.05,")
r("const ner = bump(a + KAST.tar - 0.25, a + KAST.tar + 0.05, t, 0.1); st.ned += 30 * ner; st.hg += 6 * ner;",
  "const ner = bump(a + KAST.tar - 0.25, a + KAST.tar + 0.4, t, 0.18); st.ned += 70 * ner; st.hg += 8 * ner;   // QA 26/12: nere över klippet, lyfter pinnen efter det\n      const ge = bump(PLOCK[i] + 0.1, PLOCK[i] + 1.0, t, 0.25); st.hg -= 8 * ge; st.ned -= 10 * ge;   // räcker upp pinnen till tassen")
r("const dopp = bump(DOPP, DOPP + 0.6, t, 0.2); st.ned += 46 * dopp; st.hg += 10 * dopp;","const dopp = bump(DOPP, DOPP + 0.75, t, 0.25); st.ned += 120 * dopp; st.hg += 12 * dopp;   // QA 26/12: nosen ända ner till vattnet (förut 46)\n    { const lagg = bump(SV3 + 0.9, SV3 + 1.6, t, 0.25); st.ned += 90 * lagg; st.hg += 8 * lagg; }   // lägger ner pinnen")
# pinnen
r("const iMun = (a, b) => { const D = H3.D, l = djurNu(H3, t), w = D.varld([D.MUN[0] - 10, D.MUN[1] + 20], l.x, D.k.y + l.y, l.flip); x = w.x; y = w.y; z = w.z + 0.01; r = 0.1 * l.flip; };",
"""// QA 26/12: pinnen följer huvudet (ned, hg) och kroppens lutning, så att den aldrig ligger över nosen
  const iMun = () => { const m = munNu(t); x = m.x; y = m.y; z = m.z; r = m.r; };
  const fran = (X, Y, Z, R, u) => { x = lerp(X, x, u); y = lerp(Y, y, u); z = lerp(Z, z, u); r = lerp(R, r, u); };""")
r("function pinnen(t) {","""function munNu(t) {
  const D = H3.D, l = djurNu(H3, t), st = l.st, vr = ([px, py], [ox, oy], g) => { const c = Math.cos(g * GR), s = Math.sin(g * GR); return [ox + c * (px - ox) - s * (py - oy), oy + s * (px - ox) + c * (py - oy)]; };
  const h = vr([D.MUN[0] - 10, D.MUN[1] + 20], D.HV, st.hg), w = D.varld([h[0], h[1] + st.ned], 0, 0, l.flip), g = -st.luta * l.flip * GR, c = Math.cos(g), s = Math.sin(g);
  return { x: l.x + c * w.x - s * w.y, y: D.k.y + l.y + s * w.x + c * w.y, z: w.z + 0.01, r: 0.1 * l.flip + g };
}
function pinnen(t) {""")
r("mjuk((t - S20 - 0.35) / 0.9)","mjuk((t - S20 - 0.55) / 0.75)")
r("y = lerp(SIDA + 0.025, hy, u) + 0.04 * Math.sin(PI * u);","y = lerp(SIDA + 0.025, hy, u) + 0.16 * Math.sin(PI * u) ** 0.8;")
r("[e2, e2 + 0.5], [200, 30]","[e2, e2 + 0.35], [110, 30]")
r("else if (i < 2 && t < a + KAST.tar) {","else if (i < 2 && t < a + KAST.tar + 0.1) {")
i0=s.index("    else if (i < 2 && t < a + KAST.tillbaka[1]) iMun();"); i1=s.index("    else if (t < DOPP + 0.8)")
s=s[:i0]+"""    // QA 26/12: hunden lyfter pinnen efter klippet och håller den tills leoparden tar den ur munnen (förut hoppade den till marken och reste sig själv)
    else if (i < 2) { iMun(); fran(x, SIDA + 0.012, z, 0.08, mjuk((t - a - KAST.tar - 0.1) / 0.3));
      const upp = mjuk((t - PLOCK[i] - 0.5) / 0.45); if (TASS && upp > 0) { const X = x, Y = y, Z = z, R = r; iTass(); fran(X, Y, Z, R, upp); } }
"""+s[i1:]
r("    else if (t < DOPP + 0.8) {","    else if (t < DOPP + 0.3) {")
r("    else if (t < SV3 + 1.0) iMun();\n    else { x = FOTTER3B[0]; y = SIDA + 0.012; z = FOTTER3B[1]; r = 0.05; }",
"""    else if (t < SV3 + 1.15) { iMun(); fran(P[0], SIDA + P[1], P[2], 0.12, mjuk((t - DOPP - 0.3) / 0.25)); }
    else { iMun(); fran(x, y, z, r, 1); const X = x, Y = y, Z = z, R = r; x = FOTTER3B[0]; y = SIDA + 0.012; z = FOTTER3B[1]; r = 0.05; fran(X, Y, Z, R, mjuk((t - SV3 - 1.15) / 0.2)); }""")
r("fran(x, y, z, r, 1); const X","const X")
r("lerp(v3(FOTTER3[0], SIDA + 0.03, FOTTER3[1]), ner)","lerp(v3(FOTTER3[0], SIDA + 0.1, FOTTER3[1]), ner)")
r("if (r.id === '23') { vy(r.s, 'kast', G0);","if (r.id === '23') { vy(r.s + K23, 'kast', G0);   // QA 26/12: hon tar pinnen i den nära bilden, klippet när kastet börjar (där hunden byter håll)\n   ")
# moroten ur korgen
r("bitar: bett.filter(x => t > S34m + x).length, sida: n,","bitar: bett.filter(x => t > S34m + x).length, sida: n, ur: mjuk((t - a - 0.05) / 0.4), korg: v3(KG.x + 0.01, SIDA + 0.06, 0),")
r("k.m.rotation.set(0, 0, 0.08); placera(k, MTASS.sida, MTASS.w.x + MTASS.d[0], MTASS.w.y + MTASS.d[1], leo.position.z - 0.004, true); k.m.rotation.z = 0.08; });",
  "const u = MTASS.ur, r = lerp(1.3, 0.08, u);   // QA 26/12: kommer upp ur korgen, blasten först (förut dök den upp i tassen)\n    k.m.rotation.set(0, 0, r); placera(k, MTASS.sida, lerp(MTASS.korg.x, MTASS.w.x + MTASS.d[0], u), lerp(MTASS.korg.y, MTASS.w.y + MTASS.d[1], u), leo.position.z - 0.004, true); k.m.rotation.z = r; });")
r("hall_ = v3(pos.x - 0.16, SIDA + 0.18, pos.z);","hall_ = v3(pos.x - 0.16, SIDA + (id === '31m' ? 0.13 : 0.18), pos.z);   // QA 26/12: i munhöjd för åsnan (förut vid ögat)")
# ögonen
r("return [L.blanda(f, 'jatteglad', 0.7 * upp),","return [L.blanda(f, 'jatteglad', mjuk(Math.min(tl, d - tl) / 0.15)),   // QA 26/12: hela uttrycket (0,7 gav halva ögon)\n   ")
# hästens öron
r("U.VY.mata1B = ","U.VY.mata1H = () => { const [p, m, f] = U.VY.mata1(), up = v3(0, 0.02, 0); return [p.add(up), m.add(up), f]; };   // QA 26/12: hästens öron i bild på rad 08n\nU.VY.mata1B = ")
r("const [p, m, f] = U.VY.mata1(); return [p.clone().lerp(m, 0.08)","const [p, m, f] = U.VY.mata1H(); return [p.clone().lerp(m, 0.04)")
r("if (r.id === '08n') { vy(r.s, 'mata1', G0);","if (r.id === '08n') { vy(r.s, 'mata1H', G0);")
# förslagen (bara ?forslag=…)
r("let forra = '';\nconst G0","""// QA 26/12: förslagen till Sanna, bara med ?forslag=1,2 … (före/efter-klippen); de som väljs blir vanliga vyer
const FORSLAG = new Set((new URLSearchParams(location.search).get('forslag') || '').split(','));
if (FORSLAG.has('1')) U.VY.stall1 = () => [v3(STALL1[0] + 0.03, 0.52, 1.62), v3(STALL1[0] + 0.03, 0.38, STALL1[1]), 34];
if (FORSLAG.has('2')) U.VY['hej-katter'] = () => [v3(-0.74, 0.24, 1.2), v3(-0.74, 0.135, 0.3), 29];
if (FORSLAG.has('5')) U.VY.alla = () => [v3(-0.03, 0.5, 2.2), v3(-0.03, 0.36, -0.05), 35];
let forra = '';\nconst G0""")
r("{ glid(r.s + RM.TITTUT.glid, 1.0, 'saknas', G0);","{ if (FORSLAG.has('3')) vy(r.s + RM.TITTUT.glid, 'saknas', G0); else glid(r.s + RM.TITTUT.glid, 1.0, 'saknas', G0);")
open(f,'w').write(s)
f=E+'storyboard/rader.mjs'; s=open(f).read()
r("export const TITTUT = { ut: [0.3, 0.62, 1.0]","export const TITTUT = { ut: [0.1, 0.62, 1.0]")
open(f,'w').write(s)
