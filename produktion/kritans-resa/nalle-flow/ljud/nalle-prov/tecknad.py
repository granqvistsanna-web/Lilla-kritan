"""Prov 2026-12-23: nallens ljud mer som en tecknad nalle, ur de ljud som finns (inga krediter). python3 ljud/nalle-prov/tecknad.py   (från nalle-flow/)
A rundare: +3 halvtoner. B liten nalle: +6. C tecknad: +4, tonen glider upp och ner och gungar lite. Samma styrka som originalet (starkaste 0,4 s)."""
import os,subprocess,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; EF='../../../assets/ljud/effekter/'; UT='ljud/nalle-prov/'
FILER=['brum-hej/brum-hej-2','nalle-ooo/nalle-ooo-1','nalle-hmm/nalle-hmm-1','nalle-wow/nalle-wow-2','nalle-oj/nalle-oj-4','nalle-ja/nalle-ja-1','nalle-glad/nalle-glad-1','nalle-glad/nalle-glad-2','nalle-undrar/nalle-undrar-1','nalle-nojd/nalle-nojd-1','nalle-fniss/nalle-fniss-4','nalle-hejda/nalle-hejda-1','nalle-hejda/nalle-hejda-2']
def ff(arg,x=None): return np.frombuffer(subprocess.run(['ffmpeg','-v','error',*arg,'-ac','1','-ar',str(SR),'-f','f32le','-'],input=None if x is None else x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).astype(float)
las=lambda f:ff(['-i',f'{EF}{f}.m4a'])
def styrka(x): n=int(.4*SR); c=np.cumsum(np.r_[np.zeros(n),x**2,np.zeros(n)]); return np.sqrt((c[n:]-c[:-n]).max()/n)
def ton(x,st):
    """spela med tonhöjden st(u) halvtoner (u 0-1 genom ljudet), och sträck sedan tillbaka till nästan samma längd"""
    n=len(x); r=2**(st(np.arange(n)/n)/12); pos=np.cumsum(r); pos=pos[pos<n-1]; y=np.interp(pos,np.arange(n),x); k=max(.5,len(y)/n*1.0)
    return ff(['-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={k:.4f}'],y)
V={'A':lambda u,d:3+0*u,'B':lambda u,d:6+0*u,'C':lambda u,d:4+2.6*np.sin(np.pi*np.clip(u*1.15,0,1))-1.4*u+.45*np.sin(2*np.pi*5.5*d*u)*np.clip(3*u,0,1)}
varm=lambda x:x+.35*sosfiltfilt(butter(2,[180,600],'bandpass',fs=SR,output='sos'),x)
if __name__=='__main__':
    for v,k in V.items():
        prov=[]
        for f in FILER:
            x=las(f); y=x if v=='0' else sosfiltfilt(butter(2,7000,fs=SR,output='sos'),varm(ton(x,lambda u:k(u,len(x)/SR)))); y=y*styrka(x)/styrka(y); m=abs(y).max(); y=y*min(1,.98/m)
            o=f'{UT}{v}/{os.path.basename(f)}.m4a'; os.makedirs(os.path.dirname(o),exist_ok=True)
            subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','160k',o],input=y.astype(np.float32).tobytes(),check=True)
