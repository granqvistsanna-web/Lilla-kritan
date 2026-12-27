"""Jämför två filmer ruta för ruta: största blockskillnaden (24x24 px). python3 jamfor.py a.mp4 b.mp4 [gräns 12] → intervall av rutor som skiljer"""
import sys,subprocess,numpy as np
W,H=960,540; g=float(sys.argv[3]) if len(sys.argv)>3 else 12.
def las(f): return subprocess.Popen(['ffmpeg','-v','error','-i',f,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
a,b=las(sys.argv[1]),las(sys.argv[2]); n=0; v=[]
while len(x:=a.stdout.read(W*H*3))==W*H*3 and len(y:=b.stdout.read(W*H*3))==W*H*3:
    d=np.abs(np.frombuffer(x,np.uint8).astype(np.int16)-np.frombuffer(y,np.uint8)).reshape(H,W,3).max(2)[:H//12*12]; m=d.reshape(H//12,12,W//12,12).mean((1,3)); k=np.unravel_index(m.argmax(),m.shape); v.append((m.max(),k[1]*24,k[0]*24)); n+=1
u=[i for i in range(n) if v[i][0]>g]; ut=[]
for i in u:
    if ut and i-ut[-1][1]<=3: ut[-1][1]=i
    else: ut.append([i,i])
print(n,'rutor, median',round(float(np.median([x[0] for x in v])),1),'; skiljer:'); [print(f'  {p}-{q} ({p/30:.2f}-{q/30:.2f} s) max {max(v[p:q+1])}') for p,q in ut]
