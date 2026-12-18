# passar three = M × ff + b över jämna rutor i 072 (som fframes-prov/bok/jamfor/passa.py), tar bort de 20 % sämsta (kaninens pose skiljer)
# och sätter ihop med den nuvarande GRADERING, så att den nya matrisen verkar på 3D-bilden direkt.
import numpy as np
from PIL import Image
A=[];B=[]
for t in [1,6,12,24,40,60,80,100,130,160,190]:
  a=np.asarray(Image.open(f'prov/js/{t}s.png').convert('RGB'),float); b=np.asarray(Image.open(f'prov/{t}s.png').convert('RGB'),float)
  for y in range(30,1050,40):
    for x in range(30,1890,40):
      pa=a[y-8:y+8,x-8:x+8].reshape(-1,3); pb=b[y-8:y+8,x-8:x+8].reshape(-1,3)
      if pa.std(0).max()<6 and pb.std(0).max()<6: A.append(pa.mean(0)); B.append(pb.mean(0))
A=np.array(A)/255;B=np.array(B)/255; print(len(A),'jämna rutor')
X=np.c_[B,np.ones(len(B))]
for _ in range(2):
  M=np.linalg.lstsq(X,A,rcond=None)[0]; r=np.abs(A-X@M).sum(1); k=r<np.quantile(r,0.8); X,A,B=X[k],A[k],B[k]
M=np.linalg.lstsq(X,A,rcond=None)[0]
print('fel före',(np.abs(A-B).mean(0)*255).round(1),'efter',(np.abs(A-X@M).mean(0)*255).round(1))
G=np.array([float(v) for v in "1.091 0.026 -0.061 0 -0.0302  -0.017 1.076 0.033 0 -0.0219  -0.015 -0.020 1.116 0 -0.0171".split()]).reshape(3,5)
L=G[:,:3]; g=G[:,4]; N=M[:3].T@L; n=M[:3].T@g+M[3]
print('  '.join(' '.join(f'{v:.3f}' for v in N[i])+f' 0 {n[i]:.4f}' for i in range(3))+'  0 0 0 1 0')
