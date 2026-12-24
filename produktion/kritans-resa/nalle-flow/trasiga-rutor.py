# Letar 1–3 trasiga rutor i rad: skiljer sig från rutan före och efter, som liknar varandra. python3 trasiga-rutor.py <film>
# Skriver <ruta>+<antal> <andel av bilden>. Över ca 15 % är nästan alltid trasigt (svarta rutor i 104 engelska: 78 %). 0,6–11 % är oftast snabb rörelse, titta på dem.
# Hittar stora fel. Små fel (ett streck eller en kontur som saknas i en ruta, under ca 2 %) missas, de syns bara mot en annan rendering av samma film.
import sys,subprocess,numpy as np
f=sys.argv[1]; w,h=256,144; N=3
p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',f,'-vf',f'scale={w}:{h}:flags=fast_bilinear','-an','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
q=[];n=0;X=[[] for _ in range(N)]
while len(b:=p.stdout.read(w*h*3))==w*h*3:
    q.append(np.frombuffer(b,np.uint8).reshape(h,w,3).astype(np.int16)); n+=1
    if len(q)>N+2: q.pop(0)
    for k in range(1,N+1):                       # rutorna n-1-k … n-2, mellan n-2-k och n-1
        if len(q)<k+2: X[k-1].append(0.); continue
        a,c=q[-k-2],q[-1]; e=np.abs(a-c).max(2); d=np.minimum(np.abs(q[-k-1]-a),np.abs(q[-2]-c)).max(2)
        X[k-1].append(((d>30)&(e<d/2)).mean()*100)
ut={}
for k in range(1,N+1):
    x=np.array(X[k-1])
    for i in range(len(x)):
        g=np.r_[x[max(0,i-k-6):max(0,i-k)],x[i+k+1:i+k+7]]
        if len(g) and x[i]>.6 and x[i]>2.5*np.median(g)+.4 and x[i]==x[max(0,i-k):i+k+1].max(): ut.setdefault(i-k,(round(float(x[i]),1),k))
print(f'{f.split("/")[-1]}: {n} rutor; '+', '.join(f'{i}+{k} {v}%' for i,(v,k) in sorted(ut.items())),flush=True)
