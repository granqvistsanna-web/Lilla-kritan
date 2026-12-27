"""Är bitarnas första och sista ruta lika med de gamla delarnas rutor på samma plats? (största blockskillnad, 24x24 px; under ca 8 syns inte)  python3 skarvkoll.py"""
import subprocess,os,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); N=os.path.abspath(H+'/../../../../produktion/kritans-resa/nalle-flow'); W,Y=960,540
def ruta(f,n):
    b=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-ss',f'{max(n/30-.001,0):.4f}','-i',f,'-frames:v','1','-vf',f'scale={W}:{Y}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-']); return np.frombuffer(b,np.uint8).reshape(Y,W,3).astype(int)
for r in open(H+'/bitar.txt'):
    r=r.split('#')[0].split()
    if not r: continue
    d,a,b=r[0],int(r[1]),int(r[2]); f=f'{N}/film/qa108/{d}-{a}-{b}.mp4'; g=f'{N}/film/aldre-108-24dec/gard-{d}.mp4'
    if not os.path.exists(f): print(d,a,b,'saknas'); continue
    v=[]
    for n,o in ((0,a),(1,a+1),(b-a-2,b-2),(b-a-1,b-1)):
        m=np.abs(ruta(f,n)-ruta(g,o)).max(2).reshape(Y//12,12,W//12,12).mean((1,3)); v.append(round(float(m.max()),1))
    print(d,a,b,v)
