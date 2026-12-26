# enruta.py FILM …: vyer som bara syns 1–3 rutor mellan två klipp (en gammal ruta kvar vid en skarv). qa-blixt.py missar dem när bilden före och efter också skiljer sig
import subprocess,sys,numpy as np
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','scale=64:36,format=rgb24','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,36,64,3).astype(np.int16)
    d=np.abs(np.diff(a,axis=0)).mean((1,2,3)); k=[i+1 for i in range(1,len(d)-1) if d[i]>10 and d[i]>4*min(d[i-1],d[i+1])]   # klipp: ruta i+1 är ny
    n=[(x,y-x) for x,y in zip(k,k[1:]) if y-x<=3]
    print(f.split('/')[-1],len(a),'rutor,',len(k),'klipp, korta vyer:',[f'{x//1800}:{x/30%60:05.2f} ruta {x} ({l})' for x,l in n])
