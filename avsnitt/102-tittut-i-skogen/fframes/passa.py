# passar storyboardens färger = M × fframes + b över jämna rutor (som 072:s passa.py), tar bort de 20 % sämsta (lammet, titeln, siffrorna
# finns bara i storyboarden) och skriver GRADERING. Kör med GRADERING = identiteten i video.rs och bilderna i prov/passa (rad: tid).
import numpy as np
from PIL import Image
R = {'03': '17.90', '05': '26.90', '08': '41.08', '11': '57.37', '12': '61.71', '14': '77.89', '22': '116.67', '24': '124.66', '26': '131.28', '28': '135.95'}
A = []; B = []
for rad, t in R.items():
  a = np.asarray(Image.open(f'../storyboard/frames/{rad}.jpg').convert('RGB').resize((1920, 1080)), float); b = np.asarray(Image.open(f'prov/passa/{t}s.png').convert('RGB'), float)
  for y in range(30, 1050, 40):
    for x in range(30, 1890, 40):
      pa = a[y-8:y+8, x-8:x+8].reshape(-1, 3); pb = b[y-8:y+8, x-8:x+8].reshape(-1, 3)
      if pa.std(0).max() < 6 and pb.std(0).max() < 6: A.append(pa.mean(0)); B.append(pb.mean(0))
A = np.array(A) / 255; B = np.array(B) / 255; print(len(A), 'jämna rutor')
X = np.c_[B, np.ones(len(B))]
for _ in range(2):
  M = np.linalg.lstsq(X, A, rcond=None)[0]; r = np.abs(A - X @ M).sum(1); k = r < np.quantile(r, 0.8); X, A, B = X[k], A[k], B[k]
M = np.linalg.lstsq(X, A, rcond=None)[0]
print('fel före', (np.abs(A - B).mean(0) * 255).round(1), 'efter', (np.abs(A - X @ M).mean(0) * 255).round(1))
N = M[:3].T; n = M[3]
print('  '.join(' '.join(f'{v:.4f}' for v in N[i]) + f' 0 {n[i]:.4f}' for i in range(3)) + '  0 0 0 1 0')
