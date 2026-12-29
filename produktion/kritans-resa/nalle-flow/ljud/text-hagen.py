"""122 utan röst: Malins rader som text längst ner i den snabba förhandsvisningen (före inspelningen 28/12). Från nalle-flow/, efter `rendera-hagen.sh snabb`:
python3 ljud/text-hagen.py ut.mp4 introt-och-vagen-in.mp4 (satt-ihop-hagen.sh)          Tiderna är samma som koden räknar med (Tider::ny och hagen.rs), så listan RAD kan bli Malins lista i ljudbygget sedan."""
import re,sys,json,subprocess,tempfile,importlib.util,pathlib
from PIL import Image,ImageDraw,ImageFont
R=pathlib.Path('../../..').resolve(); A=R/'avsnitt/122-bussen-till-hagen'
L={a.lstrip('R').lower().lstrip('0') or '0':float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/hagen_rader.rs').read())}
TEXT={}
for f in sorted(A.glob('rost-*.txt')):
    for r in f.read_text().splitlines():
        if m:=re.match(r'(\d+b?)-\S+\s+(?:\[[^]]*\]\s*)*(.+)',r): TEXT[m[1].lstrip('0')]=m[2]
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/hage-{n}.txt').read())}
def stopp(n,vem,namn,handl,harm,hej,tut,fakta=None):
    T=tid(n); r=[(T['vem'],vem),(T['pop']+.7,namn),(T['handl']+.6,handl),(T['harm']+1.6,harm),(T['hejda'],hej),(T['tut']+.7,tut)]
    return r+([(T['pop']+.7+L[namn]+.4+.6,fakta)] if fakta else [])
def rader():
    D={}
    D['vagen-in-hagen']=[(2.2,'1'),(5.9,'2'),(11.1,'3'),(13.2,'4')]      # som bygg-gard.py
    D['hasten']=stopp('hasten',*map(str,range(5,11))); D['ankan']=stopp('ankan','11','12','14','15','16','17','13'); D['hunden']=stopp('hunden','18','19','21','22','23','24','20')
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-hagen-tider.txt'))}
    D['fika-hagen']=[(F['paus'],'25'),(F['vill'],'26'),(F['kul'],'27'),(F['dricker'],'28'),(F['rit0_0']-.1,'29')]+[(F[f'{a}_{i}'],str(30+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'39'),(F['aker'],'40')]
    T=tid('geten'); m45=T['k3']+.25+1.5+.55+.5; m46=m45+L['45']-.2+1.5+2.1                       # extra() i hagen.rs
    D['geten']=stopp('geten','41','42','43','44','47','48')+[(m45,'45'),(m46,'46')]
    Z=json.load(open('plattor/slut-hagen.json')); D['slut-hagen']=[(Z['sett'],'49')]+[(t,str(50+i)) for i,t in enumerate(Z['ord'])]+[(Z[a],n) for a,n in (('framme','57'),('tack','58'),('fin','59'),('da','60'),('plats','61'),('hejda','62'))]
    return {k:sorted(v) for k,v in D.items()}
RAD=rader(); alla=[n for v in RAD.values() for _,n in v]
assert sorted(alla)==sorted(TEXT) and len(alla)==62,(set(TEXT)^set(alla),len(alla))
for k,v in RAD.items(): assert all(a+L[n]<=b+.02 for (a,n),(b,_) in zip(v,v[1:])),(k,[(round(a,2),n,round(a+L[n],2),round(b,2)) for (a,n),(b,_) in zip(v,v[1:]) if a+L[n]>b+.02])
if __name__=='__main__':
    T=pathlib.Path(tempfile.mkdtemp()); ty=ImageFont.truetype(str(R/'avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/media/fredoka-600.ttf') if (R/'avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/media/fredoka-600.ttf').exists() else str(R/'avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/media-matt/fredoka-600.ttf'),27)
    def skylt(n):
        f=T/f'{n}.png'
        if not f.exists():
            im=Image.new('RGBA',(960,60),(0,0,0,0)); d=ImageDraw.Draw(im)
            if n!='tom':
                b=d.textlength(TEXT[n],font=ty); d.rounded_rectangle((480-b/2-18,8,480+b/2+18,54),23,fill=(255,250,240,225)); d.text((480,30),TEXT[n],font=ty,fill=(70,50,40,255),anchor='mm')
            im.save(f)
        return f
    I=['-i',sys.argv[2]]; lista=[('tom',10.)]; t0=0.          # introt och vägen in med kritövergången, sedan delarna och resans prenumerera-kort
    FILM=[f'film/hage-{k}-snabb.mp4' for k in RAD]; KORT='kort/kort-resa.mp4'
    for i,(k,v) in enumerate(RAD.items()):
        film=FILM[i]; I+=['-i',film] if i else []
        langd=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',film])); u=0.
        for a,n in v:
            b=min(a+max(L[n]+.35,1.3),langd); a=max(a,u); lista+=[('tom',a-u),(n,b-a)]; u=b
        lista.append(('tom',langd-u))
    (T/'l.txt').write_text('ffconcat version 1.0\n'+''.join(f"file '{skylt(n)}'\nduration {d:.4f}\n" for n,d in lista if d>0.0005)+f"file '{skylt('tom')}'\n"); I+=['-i',KORT]; n=len(RAD)+1; G=''.join(f'[{i}:v]scale=960:540:flags=area:out_range=tv,fps=30,setsar=1,format=yuv420p[v{i}];' for i in range(n))
    subprocess.run(['ffmpeg','-v','error','-y',*I,'-f','concat','-safe','0','-i',str(T/'l.txt'),'-filter_complex',G+''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[b];[{n}:v]fps=30,format=rgba[t];[b][t]overlay=0:470:eof_action=pass[u]','-map','[u]','-c:v','libx264','-preset','fast','-crf','20','-movflags','+faststart',sys.argv[1]],check=True)
