"""Kamerahopp på en enda ruta, före (aldre/) och efter fogningen, och att ljudet är detsamma. Kör från repots rot: python3 produktion/youtube/shorts/sprak/koll-hopp.py"""
import subprocess,glob,numpy as np
from pathlib import Path
def g(f):
    r=subprocess.run(['nice','ffmpeg','-nostdin','-v','error','-i',f,'-vf','scale=108:192,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(r,'u1').reshape(-1,192,108).astype('f4')
def hopp(x):
    d=np.abs(np.diff(x,axis=0)).mean((1,2)); return [(i+1,round(float(d[i]),1)) for i in range(12,len(d)-12) if d[i]>2.2*max(d[i-1],d[i+1])+0.8], len(x)
md=lambda f:subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-map','0:a','-c','copy','-f','md5','-'],capture_output=True,text=True).stdout.strip()
F=sorted(f for f in glob.glob('avsnitt/*/shorts/**/aldre/*staende*.mp4',recursive=True) if any(k in f for k in('064-','066-','073-','075-','076-','077-')))
for f in F:
    n=str(Path(f).parent.parent/Path(f).name); (a,la),(b,lb)=hopp(g(f)),hopp(g(n))
    print(Path(n).stem, f'{la}/{lb}', 'ljud ok' if md(f)==md(n) else 'LJUD SKILJER', '| före', a, '| efter', b, flush=True)
