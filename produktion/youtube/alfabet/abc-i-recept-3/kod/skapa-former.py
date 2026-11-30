"""Mät SVG-formklipp ur de godkända blå bilderna. Ändrar inga rasterpixlar."""
from pathlib import Path
import json
import cv2
import numpy as np
from PIL import Image

for name in ['is', 'igloo']:
    out = Path(f'assets/rekvisita/{name}-abc/original')
    im = np.array(Image.open(out / f'{name}.png').convert('RGBA'))
    a = im.astype(int)
    blue = ((a[:, :, 3] > 245) & (a[:, :, 2] - a[:, :, 0] > 18)
            & (a[:, :, 1] - a[:, :, 0] > 12) & (a[:, :, 0] < 225)).astype('uint8')
    blue = cv2.morphologyEx(blue, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    contours, _ = cv2.findContours(blue, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    contours = sorted([c for c in contours if cv2.contourArea(c) > 20000],
                      key=lambda c: cv2.boundingRect(c)[0])
    assert len(contours) == (3 if name == 'is' else 1)
    data = {'bredd': im.shape[1], 'hojd': im.shape[0],
            'metod': 'SVG-klipp runt blå färgyta; källbildens raster är orört. Originalets halo visas inte.',
            'delar': []}
    for c in contours:
        c = cv2.approxPolyDP(c, 1.8, True)
        d = 'M' + ' L'.join(f'{x} {y}' for x, y in c[:, 0, :]) + ' Z'
        data['delar'].append({'d': d, 'bbox': list(cv2.boundingRect(c))})
    data['d'] = ' '.join(q['d'] for q in data['delar'])
    (out / f'{name}-kontur.json').write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
