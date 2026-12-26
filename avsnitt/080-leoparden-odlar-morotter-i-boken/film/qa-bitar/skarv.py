import subprocess,numpy as np
from PIL import Image
import os; Q=os.path.dirname(os.path.abspath(__file__))+'/'; F=os.path.dirname(Q[:-1])+'/'
vf='scale=in_color_matrix=bt709:out_color_matrix=bt601:in_range=tv:out_range=tv,scale=480:270,format=gray'
def r(f,n,v):
    b=subprocess.run(['ffmpeg','-v','error','-ss',str(max(0,(n-.5)/30)),'-i',f,'-frames:v','1','-vf',v,'-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(b,np.uint8).astype(int).reshape(270,480)
g='scale=480:270,format=gray'
import os
for l in open(Q+'bitar.txt'):
    n,a,b=l.split(); a=round(float(a)*30); b=round(float(b)*30); f=Q+f'{n}.mp4'
    if not os.path.exists(f) or os.path.getsize(f)<9999: continue
    d=lambda x,y: round(abs(x-y).mean(),1)
    o=F+'avsnitt-080.mp4'
    fo,so=r(o,a-1,g),r(o,b,g); f0,fl=r(f,0,vf),r(f,b-a-1,vf)
    print(n,'in: gammal→ny',d(fo,f0),'(gammal→gammal',d(fo,r(o,a,g)),') ut: ny→gammal',d(fl,so),'(gammal→gammal',d(r(o,b-1,g),so),') sista rutan ny mot gammal',d(fl,r(o,b-1,g)))
