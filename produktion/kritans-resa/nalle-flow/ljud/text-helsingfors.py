"""137 utan röst: Malins rader som text längst ner i den snabba förhandsvisningen (rösten är inte inspelad). Från nalle-flow/, efter `rendera-helsingfors.sh snabb`:
python3 ljud/text-helsingfors.py ut.mp4          Tiderna är samma som koden räknar med (Tider::ny och helsingfors.rs), så listan RAD kan bli Malins lista i ljudbygget sedan."""
import re,sys,json,subprocess,tempfile,importlib.util,pathlib
from PIL import Image,ImageDraw,ImageFont
R=pathlib.Path('../../..').resolve(); A=R/'avsnitt/137-bussen-till-helsingfors'
L={a.lstrip('R').lower().lstrip('0') or '0':float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/helsingfors_rader.rs').read())}
TEXT={}
for f in sorted(A.glob('rost-*.txt')):
    for r in f.read_text().splitlines():
        if m:=re.match(r'(\d+b?)-\S+\s+(?:\[[^]]*\]\s*)*(.+)',r): TEXT[m[1].lstrip('0')]=m[2]
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/helsingfors-{n}.txt').read())}
def stopp(n,nr,harm):
    """nr: radernas nummer i ordning. harm: så långt efter klippet till närbilden kommer den fjärde (tider() i helsingfors.rs)"""
    T=tid(n); return list(zip((T['vem'],T['pop']+.7,T['handl']+.6,T['k2']+harm,T['hejda'],T['tut']+.7),nr))
VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/helsingfors_vag.rs').read())[1])      # det enda stället där vilan i vägen in står
def rader():
    D={}; V=VILA
    D['vagen-in-helsingfors']=[(2.2,'1'),(2.2+L['1']+.5,'1b'),(5.9+V,'2'),(11.1+V,'3'),(13.2+V,'4')]      # som bygg-gard.py, V senare efter 01b (VILA i helsingfors_vag.rs)
    D['doppingen']=stopp('doppingen',('5','6','7','8','10','11'),.6); D['domkyrkan']=stopp('domkyrkan',[str(i) for i in range(12,18)],1.2); D['uttern']=stopp('uttern',[str(i) for i in range(18,24)],1.5)
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-helsingfors-tider.txt'))}
    D['fika-helsingfors']=[(F['paus'],'24'),(F['vill'],'25'),(F['kul'],'26'),(F['dricker'],'27'),(F['rit0_0']-.1,'28')]+[(F[f'{a}_{i}'],str(29+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'38'),(F['aker'],'39')]
    T=tid('isbrytaren'); U=tid('bat-ute')      # tider() och tutar() i helsingfors.rs
    D['isbrytaren']=[(T['vem'],'40'),(T['pop']+.4,'41'),*((U['m'+n],n) for n in ('42','43','43b','44','45')),(T['hejda'],'46'),(T['tut']+.7,'47')]
    Z=json.load(open('plattor/slut-helsingfors.json')); D['slut-helsingfors']=[(Z['sett'],'48')]+[(t,str(49+i)) for i,t in enumerate(Z['ord'])]+[(Z[a],n) for a,n in (('framme','56'),('tack','57'),('fin','58'),('da','59'),('plats','60'),('hejda','61'))]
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
    I=[]; G=''; lista=[]; t0=0.
    for i,(k,v) in enumerate(RAD.items()):
        film=f'film/helsingfors-{k}-snabb.mp4'; I+=['-i',film]; G+=f'[{i}:v]fps=30,setsar=1,format=yuv420p[v{i}];'
        langd=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',film])); u=0.
        for a,n in v:
            b=min(a+max(L[n]+.35,1.3),langd); a=max(a,u); lista+=[('tom',a-u),(n,b-a)]; u=b
        lista.append(('tom',langd-u))
    (T/'l.txt').write_text('ffconcat version 1.0\n'+''.join(f"file '{skylt(n)}'\nduration {d:.4f}\n" for n,d in lista if d>0)+f"file '{skylt('tom')}'\n"); n=len(RAD)
    subprocess.run(['ffmpeg','-v','error','-y',*I,'-f','concat','-safe','0','-i',str(T/'l.txt'),'-filter_complex',G+''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[b];[{n}:v]fps=30,format=rgba[t];[b][t]overlay=0:470:eof_action=pass[u]','-map','[u]','-c:v','libx264','-preset','fast','-crf','20','-movflags','+faststart',sys.argv[1]],check=True)
