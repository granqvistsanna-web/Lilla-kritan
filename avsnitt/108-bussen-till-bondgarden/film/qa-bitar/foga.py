"""108 QA 26/12: de gamla delarna (aldre-108-24dec) med de nya bitarna ur bitar.txt och ljudet ur ljud/gard-mix.wav (bygg-gard.py, 27/12: hela "Moroten.").
bash verktyg/rendera-plats.sh python3 avsnitt/108-bussen-till-bondgarden/film/qa-bitar/foga.py   → film/avsnitt-108-qa.mp4"""
import subprocess,os,tempfile
H=os.path.dirname(os.path.abspath(__file__)); N=os.path.abspath(H+'/../../../../produktion/kritans-resa/nalle-flow'); R=os.path.abspath(H+'/../../../..'); G=N+'/film/aldre-108-24dec'
n=lambda f:int(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',f],text=True).strip().strip(','))
bit={}
for r in open(H+'/bitar.txt'):
    r=r.split('#')[0].split()
    if r: bit.setdefault(r[0],[]).append((int(r[1]),int(r[2])))
T=tempfile.mkdtemp(); subprocess.run(['bash',R+'/verktyg/kritovergang/skarv.sh',G+'/intro-bondgarden.mp4',next((f'{N}/film/qa108/vagen-in-{a}-{b}.mp4' for a,b in bit.get('vagen-in',[])),G+'/gard-vagen-in.mp4'),'b-4fae4a',T+'/a.mp4'],check=True)
L=[(T+'/a.mp4',0,n(T+'/a.mp4'))]; skarv=[]; pos=L[0][2]
for d in 'kon grisen honan fika lamm-a lamm-ute lamm-b slut'.split():
    g=f'{G}/gard-{d}.mp4'; tot=n(g); p=0
    for a,b in sorted(bit.get(d,[])):
        b=min(b,tot); assert p<=a<b
        if a>p: L.append((g,p,a))
        f=f'{N}/film/qa108/{d}-{a}-{b}.mp4'; assert n(f)==b-a,f; L.append((f,0,b-a)); skarv+=[(d,pos+a),(d,pos+b)]; p=b
    if p<tot: L.append((g,p,tot))
    pos+=tot
k=N+'/kort/kort-resa.mp4'; L.append((k,0,n(k)))
F='scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p'; fil=list(dict.fromkeys(f for f,_,_ in L)); G_=''.join(f"[{i}:v]{F},split={sum(x[0]==f for x in L)}{''.join(f'[s{j}]' for j,x in enumerate(L) if x[0]==f)};" for i,f in enumerate(fil))
G_+=''.join(f'[s{j}]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{j}];' for j,(f,a,b) in enumerate(L))+''.join(f'[v{j}]' for j in range(len(L)))+f'concat=n={len(L)}:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]'
b=N+'/film/qa108/bild.mp4'; subprocess.run(['ffmpeg','-nostdin','-v','error','-y',*sum((['-i',f] for f in fil),[]),'-filter_complex',G_,'-map','[v]','-an','-c:v','libx264','-preset','fast','-crf','17',b],check=True)
ut=H+'/../avsnitt-108-qa.mp4'; subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',b,'-i',N+'/ljud/gard-mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',ut],check=True)
print(n(ut),'rutor (gamla',n(G+'/avsnitt-108-forhandsvisning-24dec.mp4'),')'); print('skarvar (rutor i filmen):',' '.join(f'{d}:{x}' for d,x in skarv))
open(H+'/skarvar.txt','w').write('\n'.join(f'{d} {x} {x/30:.2f}' for d,x in skarv)+'\n')
