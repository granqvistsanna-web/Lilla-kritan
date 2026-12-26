# gamla scenfilmen med de nya bitarna inlagda, prenumerera-kortet och ljudet orört ur den gamla filmen
import subprocess
import os; Q=os.path.dirname(os.path.abspath(__file__))+'/'; F=os.path.dirname(Q[:-1])+'/'
bitar=[(n,round(float(a)*30),round(float(b)*30)) for n,a,b in (l.split() for l in open(Q+'bitar.txt'))]
N='scale=in_color_matrix=bt709:out_color_matrix=bt601:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int,setsar=1,format=yuv420p'
inp=['-i',F+'avsnitt-080.mp4']; f=[]; led=[]; p=0
nr=len(bitar)+1
f.append(f'[0:v]split={nr}'+''.join(f'[g{i}]' for i in range(nr)))
for i,(n,a,b) in enumerate(bitar):
    inp+=['-i',Q+f'{n}.mp4']
    f.append(f'[g{i}]trim=start_frame={p}:end_frame={a},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[o{i}]')
    f.append(f'[{i+1}:v]{N},setpts=PTS-STARTPTS[n{i}]'); led+=[f'[o{i}]',f'[n{i}]']; p=b
f.append(f'[g{nr-1}]trim=start_frame={p},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[o{nr-1}]'); led.append(f'[o{nr-1}]')
f.append(''.join(led)+f'concat=n={len(led)}:v=1:a=0,fps=30[v]')
subprocess.run(['ffmpeg','-loglevel','error','-y',*inp,'-filter_complex',';'.join(f),'-map','[v]','-map','0:a','-c:v','libx264','-crf','14','-preset','medium','-color_range','tv','-colorspace','bt470bg','-r','30','-c:a','copy','-movflags','+faststart',F+'avsnitt-080-qa.mp4'],check=True)
