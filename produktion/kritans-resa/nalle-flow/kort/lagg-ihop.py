"""planeten + knappen (ur svart och vit botten) + kritirisen. python3 lagg-ihop.py mapp ut.mp4   (se bygg.sh)"""
import subprocess,sys,numpy as np,cv2
D,ut=sys.argv[1:]; W,H=1920,1080; UPP=235                           # knappen i kort.rs ligger på y 560, här högre upp över bussen
las=lambda n:subprocess.Popen(['ffmpeg','-v','error','-i',f'{D}/{n}.mp4','-an','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE).stdout
mjuk=lambda x:(lambda x:x*x*(3-2*x))(min(max(x,0),1)); lerp=lambda a,b,k:a+(b-a)*k
nal={int(a[1]):(float(a[2]),float(a[3])) for a in (r.split() for r in open(f'{D}/nallen.txt'))}
i0,i1,i2,i3=5.0,5.85,6.1,6.45
def iris(x,t,c):
    if t<.7: r=1400*mjuk(t/.7); c=(900,540)
    elif t<i0: return x
    elif t<i2: r=lerp(1400,190,mjuk((t-i0)/(i1-i0)))
    else: r=lerp(190,0,mjuk((t-i2)/(i3-i2)))
    if r<=1: return np.full_like(x,16)
    a=np.linspace(0,2*np.pi,289); rr=r*(1+.07*np.sin(9*a+t*.8)); p=np.round(np.c_[c[0]+rr*np.cos(a),c[1]+rr*np.sin(a)]*16).astype(np.int32)
    m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[p],255,cv2.LINE_AA,4); x=16+(x.astype(np.float32)-16)*(m[...,None]/255.); x=np.clip(x,0,255).astype(np.uint8)
    cv2.polylines(x,[p],True,(255,248,224),max(int(min(r/4,14)),1),cv2.LINE_AA,4); return x
e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_range=tv:out_color_matrix=smpte170m,format=yuv420p,setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','15','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
f=[las(n) for n in ('plan','svart','vitt')]; j=0
while len(b:=[x.read(W*H*3) for x in f][0:3])==3 and all(len(x)==W*H*3 for x in b):
    p,s,v=(np.frombuffer(x,np.uint8).reshape(H,W,3).astype(np.float32) for x in b)
    a=1-np.clip((v-s).mean(2,keepdims=True)/255,0,1); a[a<.012]=0; s=np.where(a>0,s,0); s,a=(np.concatenate([x[UPP:],np.zeros_like(x[:UPP])]) for x in (s,a))
    e.stdin.write(iris(np.clip(p*(1-a)+s+.5,0,255).astype(np.uint8),j/30,nal.get(j,(690,660))).tobytes()); j+=1
e.stdin.close(); e.wait(); print('rutor',j); assert j==201
