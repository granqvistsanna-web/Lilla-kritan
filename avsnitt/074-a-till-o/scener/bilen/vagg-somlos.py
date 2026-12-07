# Väggen ur vägplattan (assets/stiltest-premium/vagen-teal.png) som en lång sömlös ruta (Sanna 2026-12-07, 0:04: "create long seamless bg").
# Plattan i bildens mått (1935 × 1080), väggen y 0–840; de sista 300 px tonas över de första, så att rutan (1635 px) går ihop med sig själv
# och kan läggas efter varandra utan skarv.  python3 vagg-somlos.py -> vagg-somlos.png
from PIL import Image
import numpy as np, os
HAR = os.path.dirname(os.path.abspath(__file__))
im = Image.open(os.path.join(HAR, '../../../../assets/stiltest-premium/vagen-teal.png')).convert('RGB').resize((1935, 1080), Image.LANCZOS)
a = np.array(im).astype(float)[:840]
O = 300; W = a.shape[1] - O
k = (np.arange(O) / O)[None, :, None]
ut = a[:, :W].copy()
ut[:, :O] = a[:, W:] * (1 - k) + a[:, :O] * k
Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)).save(os.path.join(HAR, 'vagg-somlos.png'))
print(W)
