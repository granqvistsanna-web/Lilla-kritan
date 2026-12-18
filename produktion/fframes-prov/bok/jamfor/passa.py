# passar three = a*ff + b per kanal över många rutor (utan kaninen), och visar felet efter
import sys,subprocess,io, numpy as np
from PIL import Image
def bild(f,t): return np.asarray(Image.open(io.BytesIO(subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],capture_output=True).stdout)).convert('RGB'),float)
A=[];B=[]
for t in [0.5,1.5,2.2,3.0,4.0,5.0,6.5]:
  a,b=bild('three/three.mp4',t),bild('bok-fframes.mp4',t)
  for y in range(30,1050,60):
    for x in range(30,1890,60):
      pa=a[y-8:y+8,x-8:x+8].reshape(-1,3); pb=b[y-8:y+8,x-8:x+8].reshape(-1,3)
      if pa.std(0).max()<6 and pb.std(0).max()<6: A.append(pa.mean(0)); B.append(pb.mean(0))
A=np.array(A);B=np.array(B); print(len(A),'jämna rutor')
for k,n in enumerate('RGB'):
  X=np.c_[B[:,k],np.ones(len(B))]; c=np.linalg.lstsq(X,A[:,k],rcond=None)[0]
  print(n,'a=%.3f b=%.1f'%(c[0],c[1]),'fel före %.1f efter %.1f'%(np.abs(A[:,k]-B[:,k]).mean(),np.abs(A[:,k]-X@c).mean()))
# full 3x3 + b
X=np.c_[B,np.ones(len(B))]; M=np.linalg.lstsq(X,A,rcond=None)[0]; print('3x3 fel efter',np.abs(A-X@M).mean(0).round(1)); print(M.round(3))
