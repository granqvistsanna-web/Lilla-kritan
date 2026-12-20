# DA-1 trollsländan (2026-12-20, Sanna: "we should make trollslända in 3d too"). Z upp, m, huvudet mot -Y.
# Rund blå kropp i segment, runt huvud med två stora vänliga ögon, fyra vingar som egna delar med vridpunkt i roten.
# 0,6 m lång (lika stor i bild som den platta i 101). python3 bygg.py && npx -y sculta-3d eval --strict --critique --scene --out trollslanda.glb --render trollslanda.png --view quad trollslanda.sculta
import json
BLA = "(0.24,0.53,0.84)"
L = ["# genererad av bygg.py"]
# kroppen: huvud, bröst och en bakkropp av kulor som går in i varandra (segmenten), smalare bakåt
seg = []
y, r = -0.035, 0.034
for i in range(9):
    seg.append((y, r))
    y += 0.044 - 0.0012 * i
    r *= 0.95
kulor = ["sphere(0.090, segs=40) | scale(1,0.95,0.95) | move(0,-0.215,0.0)",   # huvudet
         "sphere(0.070, segs=36) | scale(0.92,1.05,0.95) | move(0,-0.095,0.0)"]  # bröstet
kulor += ["sphere(%.4f, segs=24) | scale(1,1.45,1) | move(0,%.4f,%.4f)" % (r, y, 0.006 * i * i / 8) for i, (y, r) in enumerate(seg)]
L.append("kropp = " + kulor[0] + "".join(" | add(%s)" % k for k in kulor[1:]) + ' | mat("kropp", color=%s, roughness=1) | unwrap()' % BLA)
# ögonen: stora vita kulor framåt-utåt på huvudet, svarta pupiller, en liten glans
og = [(s * 0.050, -0.250, 0.030) for s in (-1, 1)]
L.append("ogon = sphere(0.047, segs=32) | move(%.3f,%.3f,%.3f) | add(sphere(0.047, segs=32), at=[(%.3f,%.3f,%.3f)])" % (og[0] + og[1]) + ' | mat("ogon", color=(0.99,0.98,0.95), roughness=1)')
pu = [(x * 1.12, -0.283, 0.033) for x, _, _ in og]
L.append("pupiller = sphere(0.024, segs=28) | move(%.3f,%.3f,%.3f) | add(sphere(0.024, segs=28), at=[(%.3f,%.3f,%.3f)])" % (pu[0] + pu[1]) + ' | mat("pupiller", color=(0.10,0.09,0.12), roughness=1)')
gl = [(x * 1.02, -0.302, 0.048) for x, _, _ in og]
L.append("glans = sphere(0.0075, segs=16) | move(%.3f,%.3f,%.3f) | add(sphere(0.0075, segs=16), at=[(%.3f,%.3f,%.3f)])" % (gl[0] + gl[1]) + ' | mat("glans", color=(1,1,1), roughness=1)')
# ett litet leende under ögonen
L.append('mun = tube([(-0.026,-0.2918,-0.028),(-0.013,-0.2908,-0.038),(0.0,-0.2904,-0.041),(0.013,-0.2908,-0.038),(0.026,-0.2918,-0.028)], r=0.005) | mat("mun", color=(0.12,0.27,0.50), roughness=1)')
# vingarna: platta ovaler, långa rötter in i bröstet, svept lite bakåt; ådror som tunna rör ovanpå
rigg = {"forald": {}, "vridpunkter": {}}
for namn, yy, lang, bred, svep in (("f", -0.118, 0.30, 0.070, 8), ("b", -0.072, 0.27, 0.064, 22)):
    for sida, s in (("v", -1), ("h", 1)):
        n = "vinge_%s%s" % (sida, namn)
        rot = (s * 0.030, yy, 0.052)
        # ovalen längs X från roten, mitt vid halva längden, svept bakåt (+Y) med svep grader
        L.append("%s = sphere(0.5, segs=40) | scale(%.3f,%.3f,0.007) | move(%.4f,0,0) | rot(0,0,%.1f) | move(%.4f,%.4f,%.4f)"
                 % (n, lang, bred, s * (lang / 2 - 0.01), s * svep, *rot) + ' | mat("vinge", color=(0.86,0.93,0.98), roughness=1, alpha=0.55, double_sided=true)')
        # en mittådra och två grenar, i vingens plan strax ovanför
        import math
        a = math.radians(s * svep)
        def p(u, v):  # u längs vingen (0..1), v tvärs (-1..1)
            x, y_ = s * (0.02 + u * (lang - 0.05)), v * bred * 0.32
            return (rot[0] + x * math.cos(a) - y_ * math.sin(a), rot[1] + x * math.sin(a) + y_ * math.cos(a), rot[2] + 0.0045)
        ador = [[p(u, 0.15 * math.sin(u * 3)) for u in (0.0, 0.3, 0.6, 0.9)],
                [p(u, -0.9 * u) for u in (0.25, 0.45, 0.62)],
                [p(u, 0.9 * (u - 0.35)) for u in (0.4, 0.6, 0.8)]]
        tubs = ["tube(%s, r=0.0022)" % ([tuple(round(c, 4) for c in q) for q in d]) for d in ador]
        L.append("%s_adror = %s%s" % (n, tubs[0], "".join(" | add(%s)" % t for t in tubs[1:])) + ' | mat("adror", color=(0.62,0.76,0.90), roughness=1, alpha=0.7)')
        rigg["forald"][n] = "kropp"; rigg["forald"][n + "_adror"] = n
        rigg["vridpunkter"][n] = rot
open("trollslanda.sculta", "w").write("\n".join(L) + "\n")
json.dump(rigg, open("rigg.json", "w"), indent=1)
