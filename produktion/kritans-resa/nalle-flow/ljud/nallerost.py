"""Nallens röst i Kritans resa: röst A, "a bit rounder", vald av Sanna 2026-12-23. python3 ljud/nallerost.py   (från nalle-flow/)
Alla nallens ljud +3 halvtoner och lite varmare (nalle-prov/tecknad.py) → assets/ljud/effekter/nallerost-a/<samma namn>. Originalen är orörda.
"Ja" höjs mer, till samma ton som "hej hej" (Sanna: "fix ja to sound more pitch as hej hej"), med röst A:s klang."""
import glob,os,subprocess,sys,numpy as np
from scipy.signal import butter,sosfiltfilt,stft,istft
sys.path.insert(0,'ljud/nalle-prov'); from tecknad import EF,SR,las,styrka,ton,varm
JA={'nalle-ja-3':8.8}                                  # det långa "aa" 78 Hz → 130 Hz, som "hej" i röst A
def klang(y,st):
    """flytta klangen (formanterna) ner st(u) halvtoner utan att röra tonen: envelopen ur cepstrum, ruta för ruta"""
    f,t,Z=stft(y,SR,nperseg=2048,noverlap=1536); L=np.log(abs(Z)+1e-6); c=np.fft.irfft(L,axis=0); c[60:-59]=0; e=np.fft.rfft(c,axis=0).real; b=np.arange(len(f))
    g=np.stack([np.interp(b*2**(st(i/len(t))/12),b,e[:,i])-e[:,i] for i in range(len(t))],1); return istft(Z*np.exp(np.clip(g,-3,3)),SR,nperseg=2048,noverlap=1536)[1][:len(y)]
def rost(f):
    x=las(f); n=os.path.basename(f); mer=JA.get(n,3.)-3; h=lambda u:mer*np.clip((np.asarray(u)*len(x)/SR-.08)/.14,0,1)      # början av ordet (j) ligger redan högt
    y=ton(x,lambda u:3+h(u))
    if mer: y=klang(y,h)
    y=sosfiltfilt(butter(2,7000,fs=SR,output='sos'),varm(y)); y=y*styrka(x)/styrka(y); return y*min(1,.98/abs(y).max())
if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    def en(p):
        f=os.path.relpath(p,EF)[:-4]; o=f'{EF}nallerost-a/{f}.m4a'; os.makedirs(os.path.dirname(o),exist_ok=True)
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','aac','-b:a','160k',o],input=rost(f).astype(np.float32).tobytes(),check=True)
    P=sorted(glob.glob(EF+'nalle-*/*.m4a')+glob.glob(EF+'brum-hej/*.m4a')+glob.glob(EF+'brum-gullig/*.m4a'))
    with ThreadPoolExecutor(4) as e: list(e.map(en,P))
    print(len(P),'ljud')
