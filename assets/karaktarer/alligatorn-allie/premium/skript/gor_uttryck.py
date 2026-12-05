# Gör alligatorn-allie/premium/uttryck.html ur Alfons uttryck.html (samma motor och poser, Allies delar, ansikte och mun).
# Engångsskript (2026-12-05); ändringar efter det görs direkt i uttryck.html.
#   cd assets/karaktarer && python3 alligatorn-allie/premium/skript/gor_uttryck.py
s = open('apan-alfons/premium/uttryck.html').read()
def byt(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)

byt('<title>Alfons premium – uttryck och poser</title>', '<title>Allie premium – uttryck och poser</title>')
i = s.index('<!-- Alfons uttryck'); j = s.index('-->', i) + 3
s = s[:i] + '''<!-- Allie (alligatorn, Kritans ABC A på engelska) i kod, gjord som Alfons: uttryck och poser över det ansiktslösa v2-urklippet.
     Den ljusgröna nosen och den randiga magen är kvar i kroppsbilden (nosen når kroppens kanter, så den kan inte glida som Alfons
     ansiktsfläck). Ögon, kinder, näsborrar och mun ritas i kod. Ett ark med alla uttryck, eller ?bara=<namn> för ett stort
     som går neutral → uttryck → neutral. I avsnitt: window.ansikte(namn, k) med k 0–1 från neutral. -->''' + s[j:]
i = s.index('// Vridpunkter ur alfons-rigg.json'); j = s.index('const ORA = 0.5;') + len('const ORA = 0.5;')
s = s[:i] + '''// Vridpunkter ur allie-rigg.json (skript/allie_delar.py och allie_rot.py, 2026-12-05). Svansen och benen är konstens med lång rot
// i grön krita in under kroppen. Armarna är ritade runda gröna stumpar i ett stycke, vridpunkten 12 px innanför kroppens kant.
// Armar flyger inte (art-direction-v2): mellan vila och uppe (GOM.fran–GOM.till grader) glider armen in bakom kroppen
// (GOM.in px) och vrids där, gömd. Uppe (från UT.fran, fullt vid UT.till) glider den ut 36 px och upp 20 px.
const GOM = { fran: 26, till: 80, ramp: 12, in: 110 }, UT = { fran: 68, till: 90, ut: 36, upp: 20 };
const RIGG = { 'arm-l': [219, 560], 'arm-r': [796, 560], 'leg-l': [408, 820], 'leg-r': [626, 817], 'tail': [712, 725] };
// Uppmätt ur original/allie-mer-a.jpg mot allie-faceless.jpg (ansikte_matt.py): ögon (404, 266) och (612, 266) rx 20 ry 30,
// kinder (290, 371) och (719, 371) rx 30 ry 26, näsborrarna två små ovaler (444, 396) och (573, 396), leendet en lång båge över
// nosen från (322, 395) till (702, 398) med botten i (512, 478). Kroppen 207–808 × 147–846, fötterna nere i 919.
// Den öppna munnen sitter MY = 14 px under uttryckens tal, och är MUNB gånger så bred (alligatorns breda nos).
const OGON = [[404, 266], [612, 266]], KINDER = [[290, 371], [719, 371]], FOTTER = 919, MY = 14, MUNB = 1.8;
const NASOR = [[444, 396], [573, 396]];''' + s[j:]
byt("const KAWAII = { ogon: [[399, 419], [620, 418]], skala: [1.4, 1.5], kinder: [[373, 462], [647, 461]] };",
    "const KAWAII = { ogon: [[392, 280], [624, 280]], skala: [1.35, 1.4], kinder: [[282, 381], [727, 381]] };")
byt("const LINJE = '#2a1d1a', MUNLINJE = '#5e3530', MUNFARG = '#7a2a1c', KIND = '#f3a29e';",
    "const LINJE = '#2a1d1a', MUNLINJE = '#4a6236', MUNFARG = '#7a2a1c', KIND = '#f3a29e';")
byt('function figur(x, y, skala) {                 // en apa med fötterna i (x, y)', 'function figur(x, y, skala) {                 // en alligator med fötterna i (x, y)')
byt('href="cut/alfons-${fil}.png"', 'href="cut/allie-${fil}.png"')
byt("<g class=\"figuren\">${['ear-l', 'ear-r', 'tail', 'leg-l', 'leg-r'].map(n => del(n)).join('')}",
    "<g class=\"figuren\">${['tail', 'leg-l', 'leg-r'].map(n => del(n)).join('')}")
byt('<ellipse class="skugga" cx="512" cy="${FOTTER - 18}" rx="300" ry="34"', '<ellipse class="skugga" cx="512" cy="${FOTTER - 18}" rx="280" ry="34"')
byt('''<g class="kropp"><image href="cut/alfons-body-tom.png" width="1024" height="1024"/>
    <g class="drag"><image href="cut/alfons-nos.png" width="1024" height="1024"/>''',
    '''<g class="kropp"><image href="cut/allie-body.png" width="1024" height="1024"/>
    <g class="drag">''')
byt('<clipPath id="lock-${id}-${i}"><path class="lockklipp" d="M-40 -26 H40 V60 H-40Z"/></clipPath>',
    '<clipPath id="lock-${id}-${i}"><path class="lockklipp" d="M-40 -30 H40 V60 H-40Z"/></clipPath>')
byt('<ellipse rx="18" ry="26" fill="${LINJE}"/><circle class="glans" cx="-6" cy="-10" r="6" fill="#fff"/>',
    '<ellipse rx="20" ry="30" fill="${LINJE}"/><circle class="glans" cx="-7" cy="-11" r="6.5" fill="#fff"/>')
byt('''<path class="nasa" d="M489.5 429.5 L498.5 437.5 M530.5 429.5 L521.5 437.5" fill="none" stroke="#5e3530" stroke-width="10" stroke-linecap="round"/>''',
    '''${NASOR.map(([x, y]) => `<ellipse class="nasa" cx="${x}" cy="${y}" rx="8" ry="10" fill="#4a6236"/>`).join('')}''')
byt('${KINDER.map(([x, y]) => `<ellipse class="kind" cx="${x}" cy="${y}" rx="30" ry="18" fill="${KIND}"/>`).join(\'\')}',
    '${KINDER.map(([x, y]) => `<ellipse class="kind" cx="${x}" cy="${y}" rx="30" ry="22" fill="${KIND}"/>`).join(\'\')}')
i = s.index('  const ora = [6, 4];'); j = s.index("  orat('l', 0); orat('r', 1);\n") + len("  orat('l', 0); orat('r', 1);\n")
s = s[:i] + "  // Allie har inga öron (ögonknölarna och fjällen sitter i kroppsbilden).\n  const nara = n => (n === 'l') === (sida < 0), aa = armSida(fig, p, a);   // aa: så mycket armarna följer riktningen (verktyg/rigg-motor.js)\n" + s[j:]
byt("const fx = 36 * r, fy = 4 * a - 10 * u;", "const fx = 16 * r, fy = 3 * a - 8 * u;   // mindre än Alfons 36: nosen ligger kvar i kroppsbilden")
byt("rotate(${5 * r} 512 430) translate(512 430) scale(${1 - 0.08 * a} 1) translate(-512 -430)`);",
    "rotate(${2 * r} 512 380) translate(512 380) scale(${1 - 0.04 * a} 1) translate(-512 -380)`);")
byt("const ly = -26 + f.lock[i] * 40, w = 17 * Math.sqrt(Math.max(0, 1 - (ly / 25) ** 2));",
    "const ly = -30 + f.lock[i] * 46, w = 19 * Math.sqrt(Math.max(0, 1 - (ly / 29) ** 2));")
byt("${y + dy + 0.5 * f.titt[1] - 52 - 30 * (oy - 1) + f.brynY[i]}", "${y + dy + 0.5 * f.titt[1] - 56 - 34 * (oy - 1) + f.brynY[i]}")
i = s.index('  // Alfons mun (uppmätt'); j = s.index('  tandmunRita(fig, f, cx, [rx, ry, d, my]);')
s = s[:i] + '''  // Allies mun (uppmätt ur allie-mer-a.jpg): en lång båge över nosen 322–702 med ändarna kring 396 och botten i (512, 478).
  // le 1 = konstens leende, 0 = rakt streck, − = lite surt. Den öppna munnen sitter under bågens mitt och är MUNB gånger så bred.
  const cx = 512 + f.leX, b = f.leBred, le = f.le, ey = 478 - 82 * le, ky = 478 + 27 * le;
  q('.le').setAttribute('d', `M${cx - 190 * b} ${ey} C${cx - 132 * b} ${ky} ${cx + 128 * b} ${ky} ${cx + 190 * b} ${ey}`);
  q('.le').setAttribute('opacity', f.streck);
  const [rx0, ry, d, my0] = f.mun, rx = rx0 * MUNB, my = my0 + MY, h = ry * 4 / 3, topp = h * (1 - d);
  q('.mun').setAttribute('d', `M${cx - rx} ${my} C${cx - rx} ${my - topp} ${cx + rx} ${my - topp} ${cx + rx} ${my}
    C${cx + rx} ${my + h} ${cx - rx} ${my + h} ${cx - rx} ${my}Z`);
''' + s[j:]
byt("const blinka = skapaBlinka(19);", "const blinka = skapaBlinka(23);")
i = s.index('// Klappen (som Milles)'); j = s.index('const KLAPPTYP')
s = s[:i] + '''// Klappen (som Alfons): stumparna kommer fram vid kanterna, glider in framför magen och händerna möts mitt framför bröstet.
// Mått (klapparm.py): L 125, armens axel 125°, vridpunkterna 219 och 796 (mitt 507,5): in 507,5 − 219 − 125·cos15° + 3 = 171.
const KLAPP = { v: -105, dv: 30, in: 50, din: 22, ner: 10 };
''' + s[j:]
byt("const KLAPPNY = { kontakt: [-144, 150], oppen: [-126, 110], y: 32, spets: 32, gnista: [50, 22] };",
    "const KLAPPNY = { kontakt: [-144, 171], oppen: [-126, 131], y: 32, spets: 32, gnista: [50, 22] };")
byt("const RORELSE = { boj: true, blick: 19 };", "const RORELSE = { boj: true, blick: 23, oron: false };   // inga öron")
s = s.replace('stroke="#7a4a32"', 'stroke="#4a6236"')
s = s.replace(": en stor apa", ": en stor alligator")
byt("etikett(1600, 1000, 'Alfons', 48);", "etikett(1600, 1000, 'Allie', 48);")
byt("const SOV = { fil: 'cut/alfons-sover.png', cx: 512, botten: 835, skala: 1.0 };", "const SOV = { fil: null, cx: 512, botten: 835, skala: 1.0 };   // ingen sovbild än: riggen ligger kvar och sover")
# Alfons kommentarer som inte gäller Allie
rader = []
for l in s.split('\n'):
    if 'alfons-' in l and l.strip().startswith('//'):
        continue
    rader.append(l)
s = '\n'.join(rader).replace("// Alfons står på två ben", "// Allie står på två ben")
assert 'alfons-' not in s, [l for l in s.split('\n') if 'alfons-' in l]
open('alligatorn-allie/premium/uttryck.html', 'w').write(s)
print('ok', s.count('\n'))
