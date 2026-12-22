# De fyra extra stenarna (Sanna 22/12: "consider making stones in google flow", "change colors slightly"): kritig/stenar-fler-flow.jpeg (Nano Banana, 0 krediter)
# friläggs med klipp() och sprickor() ur nya-stenar.py → kritig/sten-fler-N.png (vänster till höger) och kritig/sten-fler.json (mått, kontur, detaljstreck).
#   python3 fler-stenar.py
import importlib.util, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__)); P = lambda f: os.path.join(HAR, 'kritig', f)
sys.argv = [sys.argv[0]]; sp = importlib.util.spec_from_file_location('nya', os.path.join(HAR, 'nya-stenar.py')); nya = importlib.util.module_from_spec(sp); sp.loader.exec_module(nya)
src = Image.open(P('stenar-fler-flow.jpeg')); src = ImageEnhance.Color(src.convert('RGB')).enhance(0.7)   # svagare ton: sten först, färg sedan
if src.width < 2000: src = src.resize((src.width * 2, src.height * 2), Image.LANCZOS)
rgba, mask = nya.klipp(np.asarray(src)); lab, n = ndimage.label(mask)
st = ndimage.sum(mask, lab, range(1, n + 1)); ids = sorted(np.argsort(-st)[:4] + 1, key=lambda i: ndimage.find_objects(lab == i)[0][1].start); ut = []
assert len(ids) == 4 and min(st[i - 1] for i in ids) > 20000, 'hittar inte fyra stenar'
for j, i in enumerate(ids, 1):
    s = ndimage.find_objects(lab == i)[0]; y0, y1, x0, x1 = max(0, s[0].start - 6), s[0].stop + 6, max(0, s[1].start - 6), s[1].stop + 6
    bit = rgba[y0:y1, x0:x1].copy(); bit[..., 3] *= ndimage.binary_dilation(lab[y0:y1, x0:x1] == i, iterations=4)
    namn = f'sten-fler-{j}.png'; Image.fromarray((np.clip(bit, 0, 1) * 255).astype(np.uint8)).save(P(namn))
    subprocess.run(['python3', nya.KONTUR, P(namn), P('tmp-kontur.json'), '--krymp', '10', '--mitt'], check=True, capture_output=True); K = json.load(open(P('tmp-kontur.json')))
    ut.append({'fil': namn, 'w': bit.shape[1], 'h': bit.shape[0], 'mitt': K['mitt'], 'drag': [K['d'], *nya.sprickor(bit, 2)]}); print(namn, bit.shape[1], bit.shape[0], len(ut[-1]['drag']))
os.remove(P('tmp-kontur.json')); json.dump(ut, open(P('sten-fler.json'), 'w'))
