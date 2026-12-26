import json,subprocess,sys
sys.path.insert(0,'produktion/youtube/shorts/sprak'); sys.dont_write_bytecode=True; ids=sys.argv[1:]; sys.argv=['x']
import gor
from pathlib import Path
# Den stående shorten bredvid det liggande avsnittet, 12 bilder per short: python3 produktion/youtube/shorts/sprak/par.py 028-3 029-1 …  → produktion/youtube/shorts/sprak/qa/par-ID.jpg (engelska, annars svenska)
K=gor.las_klipp(); P=json.loads(gor.PLAN.read_text()); S='produktion/youtube/shorts/sprak/qa/'
N=12
for i in ids:
    k=K[i]; r=P[i+'-en']; st=gor.utfil(k,'en'); l='en'; a=r['a']+r['off']; d=r['b']-r['a']
    if not st.exists(): st=gor.SH/k['mapp']/f"{k['namn']}.mp4"; l='sv'; a=k['a']+5.2; d=k['b']-k['a']   # svenska: 5,2 s intro
    F=gor.film(k['avs'],l); inp=[];f=''
    for n in range(N):
        t=round(d*(n+.5)/N,2); inp+=['-ss',str(t),'-i',str(st),'-ss',str(a+t),'-i',F]
        f+=f'[{2*n}:v]scale=108:192[s{n}];[{2*n+1}:v]scale=342:192[l{n}];[s{n}][l{n}]hstack[p{n}];'
    f+=''.join(f'[p{n}]' for n in range(N))+f"xstack=inputs={N}:layout="+'|'.join(f"{(n%4)*450}_{(n//4)*192}" for n in range(N))
    p=subprocess.run(['nice','ffmpeg','-nostdin','-v','error','-y',*inp,'-filter_complex',f,'-frames:v','1',S+f'par-{i}.jpg'],capture_output=True,text=True); print(i,l,r['a'],r['b'],r.get('fast'),r.get('motiv'),p.stderr[:200])
