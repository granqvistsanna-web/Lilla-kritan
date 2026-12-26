# gamla filmen med de nya bitarna inlagda; ljudet orört ur den gamla filmen
import subprocess,glob,re
import os; S=os.path.dirname(os.path.abspath(__file__))+'/'; UT=S+'../avsnitt-075-qa.mp4'
B=sorted((*map(int,re.search(r'/(\d+)-(\d+)\.mp4$',f).groups()),f) for f in glob.glob(S+'bit/*.mp4') if re.search(r'/\d+-\d+\.mp4$',f))
KRAV=[(1752,1878),(1914,2010),(3072,3198),(3234,3330),(4350,4820),(4974,5240),(5271,5397),(5433,5532),(6706,6975),(7011,7107),(8305,8356),(9359,9400),(9930,10400),(10400,10930),(10930,11460)]
assert [b[:2] for b in B]==KRAV,('saknas/fel',set(KRAV)^{b[:2] for b in B})
N='scale=in_color_matrix=bt709:out_color_matrix=bt601:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int,setsar=1,format=yuv420p'
g=[];p=0
for a,b,_ in B:
    if a>p: g.append((p,a))
    p=b
g.append((p,None)); inp=['-i',S+'../avsnitt-075.mp4']; f=[f'[0:v]split={len(g)}'+''.join(f'[g{i}]' for i in range(len(g)))]; led=[]; gi=0; p=0
def gam():
    global gi; a,b=g[gi]; f.append(f'[g{gi}]trim=start_frame={a}'+(f':end_frame={b}' if b else '')+f',setpts=PTS-STARTPTS,setsar=1,format=yuv420p[o{gi}]'); led.append(f'[o{gi}]'); gi+=1
for i,(a,b,fil) in enumerate(B):
    if a>p: gam()
    inp+=['-i',fil]; f.append(f'[{i+1}:v]{N},setpts=PTS-STARTPTS[n{i}]'); led.append(f'[n{i}]'); p=b
gam(); f.append(''.join(led)+f'concat=n={len(led)}:v=1:a=0,fps=30[v]')
subprocess.run(['ffmpeg','-loglevel','error','-y',*inp,'-filter_complex',';'.join(f),'-map','[v]','-map','0:a','-c:v','libx264','-crf','14','-preset','medium','-color_range','tv','-colorspace','bt470bg','-r','30','-c:a','copy','-movflags','+faststart',UT],check=True)
