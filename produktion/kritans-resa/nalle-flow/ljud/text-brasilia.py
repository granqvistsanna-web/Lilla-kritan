"""131 utan röst: Malins rader som text längst ner i den snabba förhandsvisningen (rösten är inte inspelad). Från nalle-flow/, efter `rendera-brasilia.sh snabb`:
python3 ljud/text-brasilia.py ut.mp4          Tiderna är samma som koden räknar med (Tider::ny, brasilia::tider och brasilia::kapybaran), så listan RAD kan bli Malins lista i ljudbygget sedan."""
import re,sys,json,subprocess,tempfile,importlib.util,pathlib
from PIL import Image,ImageDraw,ImageFont
R=pathlib.Path('../../..').resolve(); A=R/'avsnitt/131-bussen-till-brasilia'
L={a.lstrip('R').lower().lstrip('0') or '0':float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/brasilia_rader.rs').read())}
TEXT={}
for f in sorted(A.glob('rost-*.txt')):
    for r in f.read_text().splitlines():
        if m:=re.match(r'(\d+b?)-\S+\s+(?:\[[^]]*\]\s*)*(.+)',r): TEXT[m[1].lstrip('0')]=m[2]
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/brasilia-{n}.txt').read())}
VILA=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/brasilia_vag.rs').read())[1])      # det enda stället där vilan i vägen in står
def rader():
    D={}; V=VILA
    D['vagen-in-brasilia']=[(2.2,'1'),(2.2+L['1']+.5,'1b'),(5.9+V,'2'),(11.1+V,'3'),(13.2+V,'4')]      # som bygg-gard.py, V senare efter 01b (VILA i brasilia_vag.rs)
    # tider() i brasilia.rs: 14 kommer i klippet utifrån, 08, 15 och 21 i nästa klipp (m_harm)
    def ute(d): return {a:float(b) for a,b in (r.split() for r in open(f'plattor/kamera-brasilia-{d}-ute.txt'))}
    def stopp(n,vem,namn,handl,sann,hej,tut,m,dit): T=tid(n); return [(T['vem'],vem),(T['pop']+.7,namn),(T['handl']+m,handl),(T['k2']+dit,sann),(T['hejda'],hej),(T['tut']+.7,tut)]
    D['tukanen']=stopp('tukanen','5','6','7','8','10','11',2.85,.7); D['katedralen']=stopp('katedralen',*map(str,range(12,18)),.6,1.5); D['trebagsbron']=stopp('trebagsbron',*map(str,range(18,24)),5.2,.6)
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-brasilia-tider.txt'))}
    D['fika-brasilia']=[(F['paus'],'24'),(F['vill'],'25'),(F['kul'],'26'),(F['dricker'],'27'),(F['rit0_0']-.1,'28')]+[(F[f'{a}_{i}'],str(29+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'38'),(F['aker'],'39')]
    B=ute('kapybara'); T=tid('kapybaran'); D['kapybaran']=[(T['vem'],'40'),(T['pop']+.7,'41'),(T['handl']+1.4,'42'),(B['m43'],'43'),(B['m44'],'44'),(B['m45'],'45'),(T['hejda'],'46'),(T['tut']+.7,'47')]
    Z=json.load(open('plattor/slut-brasilia.json')); D['slut-brasilia']=[(Z['sett'],'48')]+[(t,str(49+i)) for i,t in enumerate(Z['ord'])]+[(Z[a],n) for a,n in (('framme','56'),('tack','57'),('fin','58'),('da','59'),('plats','60'),('hejda','61'))]
    return {k:sorted(v) for k,v in D.items()}
RAD=rader(); alla=[n for v in RAD.values() for _,n in v]
assert sorted(alla)==sorted(TEXT) and len(alla)==61,(set(TEXT)^set(alla),len(alla))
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
        film=f'film/brasilia-{k}-snabb.mp4'; I+=['-i',film]; G+=f'[{i}:v]fps=30,setsar=1,format=yuv420p[v{i}];'
        langd=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',film])); u=0.
        for a,n in v:
            b=min(a+max(L[n]+.35,1.3),langd); a=max(a,u); lista+=[('tom',a-u),(n,b-a)]; u=b
        lista.append(('tom',langd-u))
    (T/'l.txt').write_text('ffconcat version 1.0\n'+''.join(f"file '{skylt(n)}'\nduration {d:.4f}\n" for n,d in lista if d>0)+f"file '{skylt('tom')}'\n"); n=len(RAD)
    subprocess.run(['ffmpeg','-v','error','-y',*I,'-f','concat','-safe','0','-i',str(T/'l.txt'),'-filter_complex',G+''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[b];[{n}:v]fps=30,format=rgba[t];[b][t]overlay=0:470:eof_action=pass[u]','-map','[u]','-c:v','libx264','-preset','fast','-crf','20','-movflags','+faststart',sys.argv[1]],check=True)
