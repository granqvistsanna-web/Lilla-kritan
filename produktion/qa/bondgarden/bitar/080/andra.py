p='boken.js'; s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
# vyer
r("rad: () => [v3(X0 + 0.07, 0.36, 1.05), v3(X0 + 0.07, 0.15, MZ), 34] };",
"""rad: () => [v3(X0 + 0.07, 0.36, 1.05), v3(X0 + 0.07, 0.15, MZ), 34],
  // QA 2026-12-26: leoparden och hatten hela i bild, alla fem plantorna hela, natten utan bokens kant och rummet
  jaga: () => [v3(0.09, 0.42, 1.46), v3(0.09, 0.285, 0.05), 33], tre: () => [v3(0.02, 0.38, 1.3), v3(0.02, 0.2, 0.12), 30], bromsa: () => [v3(0.34, 0.42, 1.48), v3(0.34, 0.27, 0.05), 33],
  ansikte: g => [v3(g, 0.325, 0.86), v3(g, 0.3, 0.2), 29], natt: () => [v3(0.27, 0.44, 1.45), v3(0.27, 0.33, 0.05), 32], raden: () => [v3(MX[2], 0.26, 0.84), v3(MX[2], 0.115, MZ), 29.5] };""")
r("karra: () => [v3(-0.53, 0.36, 1.0), v3(-0.53, 0.205, KZ), 31]","karra: () => [v3(-0.51, 0.36, 1.0), v3(-0.51, 0.205, KZ), 32.5]")
r("lass: () => [v3(LASSX + 0.13, 0.37, 1.0), v3(LASSX + 0.13, 0.215, KZ), 29]","lass: () => [v3(LASSX + 0.17, 0.385, 1.12), v3(LASSX + 0.17, 0.225, KZ), 32]")
# leopardens platser
r("[S('16b') + 0.0, S('16b') + 0.6, ni(-0.41, LZ), ni(-0.2, LZ)]","[S('16b') + 0.0, S('16b') + 0.6, ni(LX, LZ), ni(-0.2, LZ)]")
r("ni(SX - 0.24, 0.005)","ni(SX - 0.275, 0.005)")
# näbben i blasten, inte i jorden
r("(bollen ? 26 : 38) * pick","(bollen ? 26 : 22) * pick")
# den röda flyger med näbben först och vänder sig mot talgbollen när den landar
r("GP2, BOLL, 1, 0.03], [S('27') + 4.1","GP2, BOLL, 1, 0.03, 0, 1], [S('27') + 4.1")
r("for (const [a, b, f, ti, hall, bage, sida = 0] of TURER)","for (const [a, b, f, ti, hall, bage, sida = 0, vand] of TURER)")
r("flip = hall; flax = Math.min(1, u / 0.08)","flip = vand ? -hall * Math.cos(PI * k01((u - 0.7) / 0.25)) || 0.01 : hall; flax = Math.min(1, u / 0.08)")
# kannan: ner först, sedan över magen
r("KANNA.position.copy(a.lerp(v3(r.x, r.y, KANHEM.z), c)); KANNA.position.z","KANNA.position.set(lerp(a.x, r.x, c ** 1.5), lerp(a.y, r.y, mjuk(c * 1.6)), KANHEM.z); KANNA.position.z")
r("KANNA.position.y -= 0.015 * Math.sin(PI * c); }","KANNA.position.y -= 0.03 * Math.sin(PI * c); }")
# solen sjunker hela tiden
r("0.42 * mjuk((t - s28) / 2.4) + 0.75","0.32 * mjuk((t - s28) / 2.4) + 0.1 * k01((t - s28) / (s28b + 0.2 - s28)) + 0.75")
# moroten snett över magen; ?kast: morot 3-5 kastas
r("rz = lerp((i < 2 ? -0.55 : -0.1) * Math.sin(PI * u), O.LASS[i].r0, u)","rz = lerp(i < 2 ? -1.3 * Math.sin(PI * u) : KAST ? 0.7 * Math.sin(2 * PI * u) : -0.1 * Math.sin(PI * u), O.LASS[i].r0, u)")
r("const SH_ = 0.25,","const KAST = /[?&]kast\\b/.test(location.search);   // förslag i QA 2026-12-26: leoparden kastar morot 3–5, tassen följer med upp\nconst SH_ = 0.25,")
r("else { const kh = bump(q.ta, q.upp + 0.3, t, 0.14); if (kh > 0.01) [f, p] = A.peka(f, p, tillRigg(v3(m.x, Math.min(m.y, SIDA + 0.24), 0)), kh, { hand: 1 });",
"else { const kh = bump(q.ta, q.upp + (KAST ? 0.65 : 0.3), t, KAST ? 0.2 : 0.14); if (kh > 0.01) [f, p] = A.peka(f, p, tillRigg(v3(KAST ? Math.max(m.x, leo.position.x + 0.13) : m.x, Math.min(m.y, SIDA + (KAST ? 0.34 : 0.24)), 0)), kh, { hand: 1 }); if (KAST) p = { ...p, luta: (p.luta || 0) - 6 * bump(q.upp + 0.05, q.upp + 0.6, t, 0.2), strack: (p.strack || 0) + 0.04 * bump(q.upp, q.upp + 0.45, t, 0.15) };")
open(p,'w').write(s)
