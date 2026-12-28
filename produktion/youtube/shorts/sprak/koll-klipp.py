"""Klipp i shorten som inte finns i avsnittets film: NARA = 2–20 rutor från ett klipp i filmen, alltså troligen ett utsnitt (fast/motiv/kam i klipp.json)
som byts vid fel ruta. OVRIGA är oftast stora rörelser. Titta alltid på bilderna. Kör från repots rot: python3 …/koll-klipp.py ID-SPRÅK …"""
import sys,subprocess,json,glob,os; sys.dont_write_bytecode=True
sys.path.insert(0,'produktion/youtube/shorts/sprak'); import gor, numpy as np
K=gor.las_klipp(); P=json.loads(gor.PLAN.read_text())
def kl(f,ss=None,t=None,g=18):
    r=subprocess.run(['nice','ffmpeg','-nostdin','-v','error',*(['-ss',str(ss)] if ss is not None else []),'-i',str(f),*(['-t',str(t)] if t else []),'-vf','fps=30,scale=96:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    a=np.frombuffer(r,np.uint8).reshape(-1,96*96).astype(float); d=np.abs(np.diff(a,axis=0)).mean(1); n=len(d)
    return [i+1 for i in range(12,n-14) if d[i]>g and d[i]>2.2*np.median(np.r_[d[max(0,i-6):i],d[i+1:i+7]])]
for x in sys.argv[1:]:
    i,l=x.rsplit('-',1); r=P[x]; av=K[i]['avs']; f=gor.utfil(K[i],l)
    ff=[q for q in glob.glob(f'avsnitt/{av}-*/film/avsnitt-{av}-{l}.mp4')]
    s=kl(f); m=kl(ff[0],r['a']+r['off'],r['b']-r['a'],12) if ff else None
    if m is None: print(x,'ingen film',s); continue
    fel=[(round(c/30,2),min((m or [999]),key=lambda q:abs(q-c))-c) for c in s if not any(abs(q-c)<=1 for q in m)]
    nara=[v for v in fel if abs(v[1])<=20]; ov=[v[0] for v in fel if abs(v[1])>20]
    if fel: print(x,'NARA(tid,rutor till filmens klipp)',nara,'OVRIGA',ov,flush=True)
