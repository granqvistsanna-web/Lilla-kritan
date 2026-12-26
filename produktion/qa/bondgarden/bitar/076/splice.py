# splice.py UT start:fil … — byter ut rutorna från varje start (rutnummer) i boken.mp4 mot filens rutor. Skriver UT (x264 crf 12, som originalet: bt470bg, tv).
import subprocess,sys
import os; O=os.environ.get('O','/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken/boken.mp4'); TOT=int(os.environ.get('TOT',10087))   # O, TOT: annan film (klar.sh)
nr=lambda f:int(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','))
ut=sys.argv[1]; par=sorted((int(a.split(':',1)[0]),a.split(':',1)[1]) for a in sys.argv[2:])
ing=['-i',O]; f=[]; n=[]; pos=0; hal=[]
for i,(s,fil) in enumerate(par):
    k=nr(fil); assert s>=pos; hal.append((pos,s)); hal.append((i+1,k)); ing+=['-i',fil]; pos=s+k
hal.append((pos,TOT)); g=[h for h in hal[::2] if h[1]>h[0]]
f.append(f"[0:v]split={len(g)}"+''.join(f'[o{j}]' for j in range(len(g))))
j=0
for q,h in enumerate(hal):
    if q%2==0:
        if h[1]<=h[0]: continue
        f.append(f"[o{j}]trim=start_frame={h[0]}:end_frame={h[1]},setpts=N/30/TB,setsar=1[d{len(n)}]"); j+=1
    else: f.append(f"[{h[0]}:v]scale=1920:1080:in_color_matrix=bt709:out_color_matrix=bt601:in_range=tv:out_range=tv,format=yuv420p,setparams=color_primaries=unknown:color_trc=unknown:colorspace=bt470bg:range=tv,setpts=N/30/TB,setsar=1[d{len(n)}]")
    n.append(f'[d{len(n)}]')
f.append(''.join(n)+f"concat=n={len(n)}:v=1:a=0[v]")
subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*ing,'-filter_complex',';'.join(f),'-map','[v]','-r','30','-c:v','libx264','-preset','fast','-crf','12','-pix_fmt','yuv420p','-colorspace','bt470bg','-color_range','tv',ut],check=True)
assert nr(ut)==TOT,nr(ut); print('ok',ut,TOT,[(s,s+nr(f)) for s,f in par])
