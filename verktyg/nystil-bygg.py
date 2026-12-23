#!/usr/bin/env python3
"""Bygger nya stilen (älgens leder, benrötter och kritskugga, Sanna 2026-12-23) för v2-figurerna. Rör aldrig cut/, cut-tunn/ eller uttryck.html.

  python3 verktyg/nystil-bygg.py [figurmapp ...]      # utan namn: alla som passar
Per figur: mäter ben och armar, förlänger korta benrötter (verktyg/benrot.py), lägger kritskuggan (verktyg/kritskugga.py) i premium/cut-krita/
och skriver talen till assets/karaktarer/nystil.json, som verktyg/rigg-nystil.js läser.

Handinställda tal står i figurens "egna" i json-filen. De rörs aldrig här och vinner över de uppmätta (samma nycklar, t.ex. "leg-l": {"kna": …},
"skugga", "sitter", "sov", "arm", "uttryck"). Två av dem gäller bilderna, och kräver att skriptet körs om:
  "rot":  {"leg-l": [y0, y1]}            roten byggs om från raden y0 (allt därunder är orört) med kritan i raderna y0–y1
  "rena": {"tail": [x0, y0, x1, y1]}     svarta prickar i rutan byts mot färgen bredvid
  "tofs": {"tail": [x, y, r]}            rund svans: bara tofsen inom r px blir kvar, och rester av kroppens mörka kant på den blir tofsens färg
  "lagg": {"arm-l": [[x0, y0, x1, y1, …]]}  rester av prickar och skarvar i rutan täcks med lemmens egen krita: … = dx (samma rad, dx px åt sidan, konturen
                                         ritas om) eller x, y, n (en ren ruta på n px). Gäller också -fram och -klapp
  "bort": {"tail": [[x0, y0, x1, y1]]}   en rest av kroppens kant i rutan tas bort ur delen
  "klapp": 60                            handens kopia (-klapp) tonas ut precis före handen, så många px från axeln, så att armens vita kant inte syns på magen"""
import json, re, shutil, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter
sys.path.insert(0, str(Path(__file__).parent))
from benrot import forlang
from kritskugga import main as skugga
A = Path(__file__).resolve().parent.parent / 'assets/karaktarer'; TAL = A / 'nystil.json'
# älgen har redan allt; fjärilen är låst i släta kanter; resten har inga ben, inga vanliga armar eller egen kod
UTAN = {'algen-ella', 'fjarilen-fia', 'ormen-olle', 'taxen', 'salen-selma', 'valen-vilma', 'doktorn-a', 'doktorn-b', 'citronen-cilla'}

def rena(a, x0, y0, x1, y1):
    a = a.copy(); s = a[y0:y1, x0:x1]; svart = binary_dilation((s[..., :3].max(-1) < 90) & (s[..., 3] > 0), iterations=2) & (s[..., 3] > 0)
    iy, ix = distance_transform_edt(svart | (s[..., 3] < 200), return_distances=False, return_indices=True); s[svart, :3] = s[iy[svart], ix[svart], :3]
    return a

def tofs(a, x, y, r):
    a = a.copy(); yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]; ljus = (a[..., 3] > 250) & (a[..., 0] > 230) & (a[..., 2] < 235) & (a[..., 2] > 190)
    a[binary_dilation((a[..., 3] > 0) & (a[..., 0] < 180), iterations=3) & (a[..., 3] > 0) & (a[..., 2] < 235), :3] = np.median(a[ljus][:, :3], axis=0); a[..., 3] = a[..., 3] * np.clip(r + .5 - np.hypot(xx - x, yy - y), 0, 1)
    return a

def lagg(a, ruta, form):
    """Lagar en ruta inne i en lem. form = hela delens bild (alfa och vit kant): bara färgen innanför kanten ändras, så -fram och -klapp får samma lagning"""
    x0, y0, x1, y1, *kalla = ruta; a = a.copy(); H, W = a.shape[:2]; yy, xx = np.mgrid[y0:y1, x0:x1]; ute = form[..., 3] < 128
    kant = ute | ((form[..., :3].min(-1) > 215) & (distance_transform_edt(~ute) < 13)); djup = distance_transform_edt(~kant); inne = djup > 0; f = a[..., :3].astype(float)
    if len(kalla) == 1: ny = f[yy, xx + kalla[0]]                                                             # samma rad, dx px åt sidan
    else: px, py, n = kalla; ny = f[py + np.abs((yy - y0) % (2 * n) - n), px + np.abs((xx - x0) % (2 * n) - n)]   # en ren ruta n px, speglad
    if len(kalla) == 1:                                                                                       # konturen ritas om i lemmens egen färg
        ram = (djup > 1) & (djup < 5); ram[y0:y1, x0:x1] = False; ram[:y0] = ram[y1:] = False; k = np.clip((6.5 - djup[y0:y1, x0:x1]) / 3, 0, 1)[..., None] * .8
        if ram.any(): ny = ny * (1 - k) + np.median(f[ram], 0) * k
    w = np.zeros((H, W)); w[y0 + 3:y1 - 3, x0 + 3:x1 - 3] = 1; w = (gaussian_filter(w, 1.5) * inne)[y0:y1, x0:x1, None]
    a[y0:y1, x0:x1, :3] = a[y0:y1, x0:x1, :3] * (1 - w) + ny * w
    return a

def bygg(m, gammal):
    P = A / m / 'premium'; html = (P / 'uttryck.html').read_text()
    pkt = lambda n: [float(v) for v in re.search(rf"['\"]?{n}['\"]?: \[([\d.]+), ([\d.]+)\]", html[html.index('const RIGG'):]).groups()]
    mapp, namn = re.search(r'href="(cut[^/"]*)/([a-z0-9-]+?)-(?:body|\$\{)', html).groups()
    las = lambda f: np.asarray(Image.open(f).convert('RGBA'))
    bild = lambda d: P / mapp / f'{namn}-{d}.png'
    ben = 'leg' if bild('leg-l').exists() else 'fot'
    B = las(next(f for f in (bild('body-tom'), bild('body')) if f.exists()))[..., 3] > 128
    t = {'mapp': mapp, 'namn': namn, 'skugga': gammal.get('skugga', .6)}; rot = {}; egna = gammal.get('egna', {})
    if egna: t['egna'] = egna
    for s in 'lr':
        a = las(bild(f'{ben}-{s}')); M = a[..., 3] > 128; px, py = pkt(f'leg-{s}'); ys = np.nonzero(M.any(1))[0]; bot = int(ys.max())
        w = lambda y: np.ptp(np.nonzero(M[y])[0]) if M[y].any() else 0
        kb = max(np.nonzero(B[:, x])[0].max() for x in range(int(px) - 20, int(px) + 20) if B[:, x].any())   # kroppens underkant över benet
        smal, ysmal = min((w(y), y) for y in range(kb, bot - 38)); fot = next((y for y in range(ysmal, bot - 38) if w(y) > 1.3 * smal), bot - 38)
        fotb = max(w(y) for y in range(fot, bot))
        t[f'leg-{s}'] = {'kna': [int(kb - 8), int(fot - 8)], 'ankel': [int(fot - 24), int(fot + 2)], 'fot': int(fotb)}
        if ys.min() > 744:                                                                                    # kort rot: förläng den bakom kroppen
            y0 = next(y for y in range(int(kb), fot) if w(y) < 1.15 * smal); rot[s] = (y0 + 2, max(y0 + 8, fot - 3))
        if f'leg-{s}' in egna.get('rot', {}): rot[s] = egna['rot'][f'leg-{s}']
        arm = bild(f'arm-{s}')
        if arm.exists():
            yy, xx = np.nonzero(las(arm)[..., 3] > 128); ax, ay = pkt(f'arm-{s}'); ut = (xx < ax) if s == 'l' else (xx > ax); yy, xx = yy[ut], xx[ut]
            if len(xx) > 800:
                d = np.hypot(xx - ax, yy - ay); L = float(np.percentile(d, 99.5)); i = d > .8 * L
                t[f'arm-{s}'] = {'v': round(float(np.degrees(np.arctan2(ax - xx[i].mean(), yy[i].mean() - ay))), 1), 'hand': [round(.3 * L), round(.64 * L)]}
    with tempfile.TemporaryDirectory() as tmp:
        for f in (P / mapp).glob(f'{namn}-*.png'): shutil.copy(f, tmp)
        for s, (y0, y1) in rot.items(): Image.fromarray(forlang(las(bild(f'{ben}-{s}')), y0, y1)).save(Path(tmp) / f'{namn}-{ben}-{s}.png')
        for d, ruta in egna.get('rena', {}).items(): f = Path(tmp) / f'{namn}-{d}.png'; Image.fromarray(rena(las(f), *ruta)).save(f)
        for d, c in egna.get('tofs', {}).items(): f = Path(tmp) / f'{namn}-{d}.png'; Image.fromarray(tofs(las(f), *c)).save(f)
        for d, rutor in egna.get('bort', {}).items():
            f = Path(tmp) / f'{namn}-{d}.png'; b = las(f).copy()
            for x0, y0, x1, y1 in rutor: b[y0:y1, x0:x1, 3] = 0
            Image.fromarray(b).save(f)
        for d, rutor in egna.get('lagg', {}).items():
            form = las(Path(tmp) / f'{namn}-{d}.png')
            for f in Path(tmp).glob(f'{namn}-{d}*.png'):
                b = las(f)
                for r in rutor: b = lagg(b, r, form)
                Image.fromarray(b).save(f)
        for s in 'lr' if 'klapp' in egna else '':
            f = Path(tmp) / f'{namn}-arm-{s}-klapp.png'; a = las(f).copy(); px, py = pkt(f'arm-{s}'); yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]
            v = np.radians(t[f'arm-{s}']['v']); d = -(xx - px) * np.sin(v) + (yy - py) * np.cos(v); a[..., 3] = a[..., 3] * np.clip((d - egna['klapp']) / 12 + 1, 0, 1); Image.fromarray(a).save(f)
        skugga(tmp, P / 'cut-krita', namn, egna.get('skugga', t['skugga']))
    return m, t, sorted(rot)

if __name__ == '__main__':
    tal = json.loads(TAL.read_text()) if TAL.exists() else {}
    vilka = sys.argv[1:] or [d.name for d in sorted(A.iterdir()) if (d / 'premium/uttryck.html').exists() and d.name not in UTAN]
    with ProcessPoolExecutor(5) as ex:
        for m, j in [(m, ex.submit(bygg, m, tal.get(m, {}))) for m in vilka]:
            try: _, tal[m], r = j.result(); print(m, 'ok', 'rot ' + ''.join(r) if r else '')
            except Exception as e: print(m, 'FEL', repr(e))
    TAL.write_text(json.dumps(dict(sorted(tal.items())), indent=1, ensure_ascii=False) + '\n')
