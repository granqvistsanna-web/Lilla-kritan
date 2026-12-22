# /// script
# dependencies = ["fonttools", "brotli", "shapely"]
# ///
"""Gör media/fredoka-pl-600.ttf: Fredoka 600 med alla polska bokstäver. Fredoka har bara ó, ł och Ł; accenterna och svansarna ritas
på Fredokas egna bokstäver med samma mått som i verktyg/miniatyr.js. Kör: uv run fredoka-pl.py <mapp med fredoka-600-latin(-ext).woff2>"""
import sys, tempfile, pathlib
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.merge import Merger
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString, Point
from shapely.geometry.polygon import orient
with tempfile.TemporaryDirectory() as t:
    delar = []
    for n in ("latin", "latin-ext"):
        f = instantiateVariableFont(TTFont(pathlib.Path(sys.argv[1]) / f"fredoka-600-{n}.woff2"), {"wght": 600}); f.flavor = None
        delar.append(f"{t}/{n}.ttf"); f.save(delar[-1])
    m = Merger().merge(delar)
glyf, hmtx = m["glyf"], m["hmtx"]
cmap = m.getBestCmap(); gs = m.getGlyphSet()
def form(sort, cx, top, ch):
    if sort == "akut": return LineString([(cx - 60, top + 40), (cx + 70, top + 200)]).buffer(45)
    if sort == "prick": return Point(cx, top + 130).buffer(60)
    x = cx + {"ą": 170, "Ą": 210, "ę": 50, "Ę": 120}[ch]; b = lambda u, p, q, r: (1 - u) ** 2 * p + 2 * u * (1 - u) * q + u * u * r
    return LineString([(b(i / 12, x, x - 130, x + 50), b(i / 12, 40, -130, -150)) for i in range(13)]).buffer(42)
for ch, (bas, sort) in {**{c: (b, "akut") for c, b in zip("śćźńŚĆŹŃ", "sczn" "SCZN")}, "ż": ("z", "prick"), "Ż": ("Z", "prick"),
                        **{c: (b, "svans") for c, b in zip("ąęĄĘ", "aeAE")}}.items():
    if ord(ch) in cmap: continue
    g = cmap[ord(bas)]; adv, lsb = hmtx[g]; pen = TTGlyphPen(gs); gs[g].draw(pen)
    p = [(round(x), round(y)) for x, y in orient(form(sort, adv / 2, 700 if bas.isupper() else 500, ch), -1).exterior.coords[:-1]]
    pen.moveTo(p[0]); [pen.lineTo(q) for q in p[1:]]; pen.closePath()
    namn = f"uni{ord(ch):04X}"; glyf[namn] = pen.glyph(); glyf[namn].recalcBounds(glyf); hmtx[namn] = (adv, glyf[namn].xMin)
    for tab in m["cmap"].tables:
        if tab.isUnicode(): tab.cmap[ord(ch)] = namn
for r in m["name"].names:
    if r.nameID in (1, 16): r.string = "Fredoka PL"
    elif r.nameID == 4: r.string = "Fredoka PL SemiBold"
    elif r.nameID == 6: r.string = "FredokaPL-SemiBold"
m.setGlyphOrder(list(glyf.glyphOrder)); m["OS/2"].usWeightClass = 600
m.save(pathlib.Path(__file__).parent / "media/fredoka-pl-600.ttf")
