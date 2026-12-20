# Flows färgtextur -> ljushetskarta som bark.png i 101 (176–255, medel ca 216): filmen och förhandsvisningen
# multiplicerar sakens egen färg med den. python3 ljushet.py flow-blad-original.jpg blad.png
import sys
import numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert("L").resize((1024, 1024), Image.LANCZOS)).astype(float)
lo, hi = np.percentile(a, 1), np.percentile(a, 99.5)
b = 176 + (np.clip((a - lo) / (hi - lo), 0, 1)) * 79
Image.fromarray(b.round().astype(np.uint8)).save(sys.argv[2])
print(sys.argv[2], b.min(), b.max(), round(b.mean(), 1))
