# Mintkullarna (assets/stiltest-premium/vaggar/mint-kullar.png) i tealtoner, så att refrängen hör ihop med den teal vägen
# (Sanna 2026-12-06, 0:48). Varje pixel hör till himlen, bakre eller främre kullen (närmaste medelfärg) och flyttas till sin nya färg
# med kritstrukturen kvar (skillnaden mot medelfärgen följer med).  python3 kullar-teal.py -> kullar-teal.png
from PIL import Image
import numpy as np, os
HAR = os.path.dirname(os.path.abspath(__file__))
src = np.array(Image.open(os.path.join(HAR, '../../../../assets/stiltest-premium/vaggar/mint-kullar.png')).convert('RGB')).astype(float)
FRAN = np.array([[147, 227, 193], [131, 177, 122], [86, 165, 86]], float)   # himlen, bakre kullen, främre kullen
TILL = np.array([[40, 146, 119], [58, 166, 133], [30, 124, 98]], float)   # himlen = väggens teal (40,146,119), bakre kullen ljusare, främre mörkare (Sanna 2026-12-07, 0:48: "fit more with the teal road")
d = ((src[:, :, None, :] - FRAN[None, None]) ** 2).sum(-1)
n = d.argmin(-1)
ut = np.clip(TILL[n] + (src - FRAN[n]), 0, 255).astype(np.uint8)
Image.fromarray(ut).save(os.path.join(HAR, 'kullar-teal.png'))
