# jämför three.js och fframes i rutor (medelfärg) vid flera tider; argument: three.mp4 fframes.mp4
import sys,subprocess,io
from PIL import Image
T=[0.5,2.2,4.0,5.0,7.0,8.5,10.0]; R={'skrivbord':(40,900,200,120),'himmel':(860,40,200,60),'gras':(200,860,300,150),'kulle':(600,420,200,60),'kanin':(900,350,40,40)}
def bild(f,t): return Image.open(io.BytesIO(subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],capture_output=True).stdout)).convert('RGB')
summa=0;n=0
for t in T:
  a,b=bild(sys.argv[1],t),bild(sys.argv[2],t); rad=[]
  for k,(x,y,w,h) in R.items():
    ma=[sum(c)/len(c) for c in zip(*a.crop((x,y,x+w,y+h)).getdata())]; mb=[sum(c)/len(c) for c in zip(*b.crop((x,y,x+w,y+h)).getdata())]
    d=max(abs(p-q) for p,q in zip(ma,mb)); summa+=d;n+=1
    rad.append(f"{k} {tuple(round(v) for v in ma)}/{tuple(round(v) for v in mb)} Δ{d:.0f}")
  print(f"{t:>4}s  "+" · ".join(rad))
print(f"medel Δ {summa/n:.1f}")
