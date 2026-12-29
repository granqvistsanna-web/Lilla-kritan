"""129 utan röst: Malins rader som text längst ner i den snabba förhandsvisningen (rösten är inte inspelad). Från nalle-flow/, efter `rendera-tokyo.sh snabb`:
python3 ljud/text-tokyo.py ut.mp4          Tiderna är samma som koden räknar med (Tider::ny och tokyo.rs), så listan RAD kan bli Malins lista i ljudbygget sedan."""
import re,sys,json,subprocess,tempfile,importlib.util,pathlib
from PIL import Image,ImageDraw,ImageFont
R=pathlib.Path('../../..').resolve(); A=R/'avsnitt/129-bussen-till-tokyo'
L={a.lstrip('R').lower().lstrip('0') or '0':float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/tokyo_rader.rs').read())}
TEXT={}
for f in sorted(A.glob('rost-*.txt')):
    for r in f.read_text().splitlines():
        if m:=re.match(r'(\d+b?)-\S+\s+(?:\[[^]]*\]\s*)*(.+)',r): TEXT[m[1].lstrip('0')]=m[2]
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/tokyo-{n}.txt').read())}
def stopp(n,vem,namn,handl,harm,hej,tut,fakta=None):
    T=tid(n); r=[(T['vem'],vem),(T['pop']+.7,namn),(T['handl']+.6,handl),*([(T['k2']+.35,harm)] if harm else []),(T['hejda'],hej),(T['tut']+.7,tut)]
    return r+([(T['pop']+.7+L[namn]+.4,fakta)] if fakta else [])
VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/tokyo_vag.rs').read())[1])      # det enda stället talet står på
def rader():
    D={}; V=VILA
    D['vagen-in-tokyo']=[(2.2,'1'),(2.2+L['1']+.5,'1b'),(5.9+V,'2'),(11.1+V,'3'),(13.2+V,'4')]      # som bygg-gard.py, V senare efter 01b (VILA i tokyo_vag.rs)
    D['karpen']=stopp('karpen','5','6','7','8','10','11')
    t=tid('taget'); u=tid('trad-ute'); D['taget']=[(t['vem'],'12'),(t['pop']+.7,'13'),(t['handl']+.6,'14'),(u['tag1']+.1,'15'),(t['hejda'],'16'),(t['tut']+.7,'17')]      # 15 när sista vagnen är ute (tokyo::avgang)
    D['glasogonfageln']=stopp('glasogonfageln',*map(str,range(18,24)))
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-tokyo-tider.txt'))}
    D['fika-tokyo']=[(F['paus'],'24'),(F['vill'],'25'),(F['kul'],'26'),(F['dricker'],'27'),(F['rit0_0']-.1,'28')]+[(F[f'{a}_{i}'],str(29+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'38'),(F['aker'],'39')]
    m31=F['fakta_0']+L['30b']+.45; i=D['fika-tokyo'].index((F['fakta_0'],'31')); D['fika-tokyo'][i:i+1]=[(F['fakta_0'],'30b'),(m31,'31'),(m31+L['31']+.45,'31b')]      # ONIGIRI i fika/src/tokyo.rs (Sanna 29/12)
    T=tid('korsbarstraden'); U=tid('trad-ute')      # tider() och blom() i tokyo.rs
    D['korsbarstraden']=[(T['vem'],'40'),(T['pop']+.4,'41'),(U['ut1']+.6,'42'),(U['regn']+1.,'43'),(U['ut2']+.6,'44'),(U['m45'],'45'),(T['hejda'],'46'),(T['tut']+.7,'47')]
    Z=json.load(open('plattor/slut-tokyo.json')); D['slut-tokyo']=[(Z['sett'],'48')]+[(t,str(49+i)) for i,t in enumerate(Z['ord'])]+[(Z[a],n) for a,n in (('framme','56'),('tack','57'),('fin','58'),('da','59'),('plats','60'),('hejda','61'))]
    return {k:sorted(v) for k,v in D.items()}
RAD=rader(); alla=[n for v in RAD.values() for _,n in v]
assert sorted(alla)==sorted(TEXT) and len(alla)==63,(set(TEXT)^set(alla),len(alla))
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
    I=[]; G=''; lista=[]; t0=0.
    for i,(k,v) in enumerate(RAD.items()):
        film=f'film/tokyo-{k}-snabb.mp4'; I+=['-i',film]; G+=f'[{i}:v]fps=30,setsar=1,format=yuv420p[v{i}];'
        langd=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',film])); u=0.
        for a,n in v:
            b=min(a+max(L[n]+.35,1.3),langd); a=max(a,u); lista+=[('tom',a-u),(n,b-a)]; u=b
        lista.append(('tom',langd-u))
    (T/'l.txt').write_text('ffconcat version 1.0\n'+''.join(f"file '{skylt(n)}'\nduration {d:.4f}\n" for n,d in lista if d>0)+f"file '{skylt('tom')}'\n"); n=len(RAD)
    subprocess.run(['ffmpeg','-v','error','-y',*I,'-f','concat','-safe','0','-i',str(T/'l.txt'),'-filter_complex',G+''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[b];[{n}:v]fps=30,format=rgba[t];[b][t]overlay=0:470:eof_action=pass[u]','-map','[u]','-c:v','libx264','-preset','fast','-crf','20','-movflags','+faststart',sys.argv[1]],check=True)
