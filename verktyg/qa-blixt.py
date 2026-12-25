# hittar enstaka bildrutor som avviker från båda grannarna medan grannarna är lika (felritad ruta)
import subprocess, sys, numpy as np
f=sys.argv[1]; W,H=160,90
p=subprocess.Popen(["ffmpeg","-v","error","-i",f,"-vf",f"scale={W}:{H}","-f","rawvideo","-pix_fmt","gray","-"],stdout=subprocess.PIPE)
a=np.frombuffer(p.stdout.read(),np.uint8).reshape(-1,H,W).astype(np.int16)
d1=np.abs(a[1:-1]-a[:-2]).mean((1,2)); d2=np.abs(a[1:-1]-a[2:]).mean((1,2)); dn=np.abs(a[2:]-a[:-2]).mean((1,2))
hit=[(i+1,round(float(min(d1[i],d2[i])),2)) for i in range(len(dn)) if min(d1[i],d2[i])>1.0 and dn[i]<0.4*min(d1[i],d2[i])]
print(len(a),"rutor,",len(hit),"misstänkta:",[(n,round(n/30,2),v) for n,v in hit])
