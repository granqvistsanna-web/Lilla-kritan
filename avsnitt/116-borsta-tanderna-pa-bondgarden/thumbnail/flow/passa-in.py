# original-1.jpeg → ../miniatyr-utan-text.png (1280×720), de svarta prickarna vid öronen lagade.  uv run --with opencv-python-headless passa-in.py
import cv2, numpy as np, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b = cv2.imread('original-1.jpeg')
m = np.zeros(b.shape[:2], np.uint8)
m[60:180, 750:1140] = (b[60:180, 750:1140].max(2) < 75)   # bara öronens område, inte ögonen
b = cv2.inpaint(b, cv2.dilate(m, np.ones((5, 5))), 4, cv2.INPAINT_TELEA)
b = cv2.resize(b, (1290, 720), interpolation=cv2.INTER_AREA)[:, 5:1285]
cv2.imwrite('../miniatyr-utan-text.png', b); print('lagade punkter:', int(m.sum()))
