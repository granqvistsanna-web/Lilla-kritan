# Turkosa stenen i 070 (Sanna 2026-12-03: "torquise stone more like this", ett foto på slipade turkoser): en rund, slät, blank sten
# (kaboschong), himmelsturkos med bruna och sandfärgade ådror (matrix) och ljusa prickar, inte en slipad ädelsten (den är adelsten-svg.py,
# bilden i original/adelsten.png). Ljuset uppe till vänster, vit klistermärkeskant. Ansiktet läggs på i kit.js sten().
# sten.png = denna i dubbel storlek (1200 × 1040): python3 sten-svg.py && node png.mjs sten.svg sten.png
import math, random
R = random.Random(7)
W, H, CX, CY = 600, 520, 300, 270
# konturen: en lite knölig oval (inte en perfekt ellips), som en handslipad sten
pts = []
for i in range(48):
    v = 2 * math.pi * i / 48
    r = 1 + .02 * math.sin(3 * v + .6) + .015 * math.sin(5 * v + 1.9)
    pts.append((CX + 255 * r * math.cos(v), CY + 198 * r * math.sin(v)))
def mjuk(p):   # sluten Catmull-Rom → kubiska Bézier
    n = len(p); d = f'M{p[0][0]:.1f} {p[0][1]:.1f}'
    for i in range(n):
        a, b, c, e = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        d += f' C{b[0] + (c[0] - a[0]) / 6:.1f} {b[1] + (c[1] - a[1]) / 6:.1f} {c[0] - (e[0] - b[0]) / 6:.1f} {c[1] - (e[1] - b[1]) / 6:.1f} {c[0]:.1f} {c[1]:.1f}'
    return d + ' Z'
OUT = mjuk(pts)
# ådrorna: ett nät av tunna, kantiga sprickor som grenar sig (matrix), med sandfärgade fläckar längs nätet, som på fotot
adror, flackar = [], []
def spricka(x, y, v, n, w, djup=0):
    p = [(x, y)]
    for i in range(n):
        v += R.uniform(-.8, .8); x += 9 * math.cos(v); y += 9 * math.sin(v)
        if (x - 300) ** 2 / 150 ** 2 + (y - 280) ** 2 / 95 ** 2 < 1: v += math.pi * .8; x += 18 * math.cos(v); y += 18 * math.sin(v)   # vänd vid ansiktet
        p.append((x, y))
        if djup < 2 and R.random() < .12: spricka(x, y, v + R.choice([-1, 1]) * R.uniform(.7, 1.3), R.randint(4, 10), w * .7, djup + 1)
    d = 'M' + ' L'.join(f'{a:.0f} {b:.0f}' for a, b in p)
    adror.append(f'<path d="{d}" fill="none" stroke="#C9AE7E" stroke-width="{w * 3.2:.1f}" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>')
    adror.append(f'<path d="{d}" fill="none" stroke="#7A5634" stroke-width="{w:.1f}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>')
    for a, b in p[1::4]:
        if R.random() < .5:
            k = [(a + R.uniform(8, 24) * math.cos(t) , b + R.uniform(6, 16) * math.sin(t)) for t in [j * math.pi / 3 + R.uniform(-.3, .3) for j in range(6)]]
            flackar.append(f'<path d="M{" L".join(f"{u:.0f} {q:.0f}" for u, q in k)} Z" fill="#DCC898" opacity="{R.uniform(.45, .8):.2f}"/>')
# sprickorna börjar vid kanterna och går inte in över mitten, där ansiktet sitter (ögon y 250, mun y 305)
for x, y, v in [(70, 300, -1.2), (150, 410, 2.4), (300, 455, -2.6), (450, 420, -.6), (530, 300, -1.9), (470, 120, 2.2), (300, 95, .2), (130, 170, -2.4)]:
    spricka(x, y, v, R.randint(12, 22), R.uniform(2.4, 3.6))
prickar = ''.join(f'<circle cx="{R.uniform(60, 540):.0f}" cy="{R.uniform(90, 460):.0f}" r="{R.uniform(2, 5.5):.1f}" fill="#E9FFFF" opacity="{R.uniform(.35, .7):.2f}"/>' for _ in range(22))
moln = ''.join(f'<ellipse cx="{R.uniform(90, 510):.0f}" cy="{R.uniform(110, 440):.0f}" rx="{R.uniform(40, 110):.0f}" ry="{R.uniform(25, 70):.0f}" fill="{R.choice(["#7FE0E6", "#2FA9BD", "#5CC9B8", "#9BE8EC"])}" opacity="{R.uniform(.18, .35):.2f}" filter="url(#sudd)"/>' for _ in range(12))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{2 * W}" height="{2 * H}">
<!-- Turkosa stenen (kaboschong med ådror) i 070, genererad av sten-svg.py; ändra hellre i skriptet än för hand. -->
<defs><filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
<filter id="korn"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.25"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<filter id="sudd" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
<radialGradient id="kropp" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#7FE3EA"/><stop offset=".45" stop-color="#3FC3D2"/><stop offset=".85" stop-color="#1F9DB2"/><stop offset="1" stop-color="#17859A"/></radialGradient>
<radialGradient id="glans" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="skugga" cx=".62" cy=".72" r=".55"><stop offset=".55" stop-color="#0C5E70" stop-opacity="0"/><stop offset="1" stop-color="#0C5E70" stop-opacity=".45"/></radialGradient>
<clipPath id="form"><path d="{OUT}"/></clipPath></defs>
<g filter="url(#hand)">
<path d="{OUT}" fill="#fff" stroke="#fff" stroke-width="30" stroke-linejoin="round"/>
<g clip-path="url(#form)">
<path d="{OUT}" fill="url(#kropp)"/>
{moln}
{''.join(flackar)}
{''.join(adror)}
{prickar}
<path d="{OUT}" fill="url(#skugga)"/>
<rect width="{W}" height="{H}" filter="url(#korn)" opacity=".1"/>
</g>
<path d="{OUT}" fill="none" stroke="#11667A" stroke-width="5" opacity=".45"/>
<ellipse cx="190" cy="150" rx="95" ry="45" transform="rotate(-24 190 150)" fill="url(#glans)"/>
<ellipse cx="168" cy="140" rx="34" ry="13" transform="rotate(-24 168 140)" fill="#fff" opacity=".85"/>
<circle cx="430" cy="118" r="8" fill="#fff" opacity=".8"/>
</g>
</svg>'''
open('sten.svg', 'w').write(svg)
