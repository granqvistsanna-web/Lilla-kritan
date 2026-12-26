# /// script
# dependencies = ["opencv-python-headless", "numpy"]
# ///
"""Startbilderna till varianterna H, I och J: de riktiga dinorna (lager/rosa, lager/lilla) in i Flows dalbilder, med skugga på marken och ormbunkarna framför.
   uv run rikare_start.py     -> flyg/rikare/start-h.jpg, start-i.jpg, start-j.jpg (1920 x 1080), first_frame till Flow"""
import json, os, cv2, numpy as np
HAR = os.path.dirname(os.path.abspath(__file__)); W, H = 1920, 1080; D = json.load(open(f'{HAR}/lager/data.json'))
# scen: dalbild, dinorna (vem, bild i gången, fötternas x och y, bildpunkter per meter, marklutning i grader), hörnväxter framför
SCEN = {'h': ('dal-h.jpeg', [('lilla', 34, 455, 920, 172, -5), ('rosa', 21, 775, 925, 180, -4)], True),
        'i': ('dal-i.jpeg', [('lilla', 34, 575, 935, 112, 0), ('rosa', 21, 800, 930, 118, 0)], False),
        'j': ('dal-j.jpeg', [('lilla', 34, 548, 836, 150, 0), ('rosa', 21, 838, 826, 156, -2)], False)}
for n, (bild, dinor, front) in SCEN.items():
    dal = cv2.resize(cv2.imread(f'{HAR}/flyg/rikare/{bild}'), (W, H), interpolation=cv2.INTER_LANCZOS4); b = dal.astype(np.float32)
    for vem, k, x, y, pxm, grad in dinor:
        r = pxm / 175; m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int(x - 14 * r), int(y + 1)), (int(84 * r), int(11 * r)), grad, 0, 360, 1, -1, cv2.LINE_AA)
        m = cv2.GaussianBlur(m, (0, 0), 5 * r)[..., None] * .5; b = b * (1 - m) + b * m * np.array([.55, .72, .62], np.float32)
        l = cv2.imread(f'{HAR}/lager/{vem}/{k:03d}.png', cv2.IMREAD_UNCHANGED).astype(np.float32) / 255; l[..., :3] *= l[..., 3:]; s = pxm / D[vem]['pxm']; l = cv2.GaussianBlur(l, (0, 0), max(.01, .45 / s - .35))
        a = np.radians(grad); c, q = s * np.cos(a), s * np.sin(a); ax, ay = D[vem]['ankare']
        L = cv2.warpAffine(l, np.array([[c, -q, x - c * ax + q * ay], [q, c, y - q * ax - c * ay]]), (W, H)); b = b * (1 - L[..., 3:]) + L[..., :3] * 255
    if front:   # ormbunkarna i hörnen: mörkgröna, sammanhängande, från nederkanten
        hsv = cv2.cvtColor(dal, cv2.COLOR_BGR2HSV); m = ((hsv[..., 2] < 135) & (hsv[..., 0] > 40) & (hsv[..., 0] < 100)).astype(np.uint8); m[:760] = 0; m[:, 640:1500] = 0
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); _, lab, st, _ = cv2.connectedComponentsWithStats(m); m = np.isin(lab, [i for i in range(1, len(st)) if st[i, 4] > 1500]).astype(np.float32)
        m = cv2.GaussianBlur(m, (0, 0), .9)[..., None]; b = b * (1 - m) + dal * m
    cv2.imwrite(f'{HAR}/flyg/rikare/start-{n}.jpg', np.clip(b + .5, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
