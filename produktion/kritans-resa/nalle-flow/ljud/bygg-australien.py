"""Ljudet till 138 Bussen till Australien: Malin och effekterna ur manus.md, tiderna ur plattor/australien-*.txt (rendera-australien.sh tider). Som bygg-polen.py.
Bara stoppen som är byggda (koalan, den rosa sjön, näbbdjuret, kängurun). Från nalle-flow/, provet med de fyra efter varandra: python3 ljud/bygg-australien.py film/australien-prov.mp4 [snabb]
När vägen in, fikan och slutet finns: egen gren i bygg-gard.py ur STOPP, som de andra resorna. Nallens nivåer: verktyg/nalleljud.json."""
import re,sys,glob,os,json,subprocess,numpy as np
R='../../..'; A=R+'/avsnitt/138-bussen-till-australien'; ro=R+'/assets/ljud/roster/bussen-till-australien/'; ef=R+'/assets/ljud/effekter/'
L={a.lstrip('R').lower().lstrip('0'):float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/australien_rader.rs').read())}
REP={os.path.basename(f).split('-')[0].lstrip('0'):os.path.basename(f)[:-4] for f in glob.glob(ro+'[0-9]*.m4a')}
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/australien-{n}.txt').read())}
def ungen(t):
    """ungen() i ../stopp/src/australien.rs"""
    b=t['pop']+.7+L['41']+.7; h=b+.4; m42=h+.4; mage=m42+L['42']+.8; m43=mage+2.4; o=m43+L['43']+.4; u=o+1.1; m44=u+.6; nos=m44+L['44']+.6; return dict(hopp=h,m42=m42,mage=mage,m43=m43,oron=o,upp=u,m44=m44,nos=nos,m45=nos+.6)
U=tid('sjo-ute')      # tiderna då sjön ses utifrån
def stopp(n,nr,mitt,eff):
    t=tid(n); m=[(t['vem'],nr[0]),(t['pop']+.7,nr[1]),*mitt(t),(t['hejda'],nr[2]),(t['tut']+.7,nr[3])]; e={k:a+L[k] for a,k in m}
    assert all(a+L[k]<=b+.02 for (a,k),(b,_) in zip(m,m[1:])),m
    return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=[(a,REP[k]) for a,k in m],eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t,e)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
HOPP=lambda a:[(a,'dino-hopp/dino-hopp-1',-12),(a+.56,'landa-mjuk/landa-mjuk-1',-6)]
STOPP={
  'koalan':stopp('koalan',('5','6','10','11'),lambda t:[(t['handl']+1.2,'7'),(t['k2']+.6,'8')],lambda t,e:[(t['kliv']+.35,'skrap-bark/skrap-bark-1',-19),(t['kliv']+1.35,'skrap-bark/skrap-bark-2',-19),(t['handl']+.1,'mums/mums-5',-13),(e['7']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(e['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(e['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  'sjon':stopp('sjon',('12','13','16','17'),lambda t:[(U['m14'],'14'),(U['m15'],'15')],lambda t,e:[(e['13']+.02,'nalle-wow/nalle-wow-1',-15.9),(U['ut']+.6,'glimt/glimt-2',-13),(U['ut']+1.,'pling/pling-1',-14),(e['15']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(e['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  'nabbdjuret':stopp('nabbdjuret',('18','19','22','23'),lambda t:[(t['handl']+.6,'20'),(t['k2']+1.4,'21')],lambda t,e:[(t['kliv']+.1,'prassel-gras/prassel-gras-1',-8),(t['kliv']+.3,'plask/plask-2',-9),(t['kliv']+1.6,'plask/plask-2',-13),(e['19']+.05,'nalle-wow/nalle-wow-2',-8.6),(t['handl']+.15,'plask/plask-2',-8),(t['k2'],'plask/plask-1',-10),(t['k2']+.85,'skaka-vatten/skaka-vatten-1',-9),(e['21']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(e['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  'kangurun':stopp('kangurun',('40','41','46','47'),lambda t:[(ungen(t)['m'+k],k) for k in ('42','43','44','45')],lambda t,e:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['kliv']+.1,'prassel-gras/prassel-gras-1',-4)]+[x for i in range(3) for x in HOPP(t['kliv']+.65+.7*i)]+[(e['41']+.05,'nalle-wow/nalle-wow-1',-15.9)]+HOPP(ungen(t)['hopp'])
      +[(t['harm']+.45,'prassel-tyg/prassel-tyg-1',-14),(t['harm']+1.4,'prassel-tyg/prassel-tyg-1',-14),(ungen(t)['m43']-.75,'nalle-hmm/nalle-hmm-2',-15.5),(ungen(t)['upp']+.1,'mus-pip/mus-pip-6',-13),(e['45']+.1,'nalle-nojd/nalle-nojd-2',-18.2),(e['46']+.1,'nalle-hejda/nalle-hejda-1',-6.3)])}
if __name__=='__main__':
    from scipy.signal import butter,sosfiltfilt
    SR=48000; o=R+'/produktion/ljud-original/047-buss/'; sn='-snabb' if 'snabb' in sys.argv[2:] else ''; db=lambda x:10**(x/20); MEL=(R+'/assets/ljud/musik/kritans-resa/varm/varm-badd-a-lang.m4a',-17.4-4)          # varm natur (README i musikmappen), hela serien 4 dB lägre
    def las(f,a=0,d=None): g=glob.glob(f'{ef}nallerost-a/*/{os.path.basename(f)}'); return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',g[0] if g else f,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
    filmer=[f'film/australien-{d}{sn}.mp4' for d in STOPP]; langd=[float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip(' ,\n')) for f in filmer]
    n=int(sum(langd)*SR); T=np.arange(n)/SR; rost,ovr,mel=(np.zeros((n,2)) for _ in range(3))
    def lagg(ut,x,t,g=0.): x=x*db(g); a=int(t*SR); e=min(n,a+len(x)); ut[a:e]+=x[:e-a]
    pf,br,t0,lista=[(0,1)],[],0.,[]
    for (d,s),l in zip(STOPP.items(),langd):
        for a,f in s['malin']: lagg(rost,las(f'{ro}{f}.m4a'),t0+a); lista.append((t0+a,'MALIN '+f))
        for a,f,g in s['eff']: lagg(ovr,las(f'{ef}{f}.m4a'),t0+a,g); lista.append((t0+a,'  '+f))
        pf+=[(t0+3,1),(t0+5,0),(t0+s['tut'],0),(t0+s['tut']+3.2,1)]; br.append(t0+5); t0+=l
    # bussen: ljud C, som i bygg-gard.py
    fart=np.interp(T,*zip(*pf)); bp=lambda x,l,h:sosfiltfilt(butter(2,[l,h],'bandpass',fs=SR,output='sos'),x); norm=lambda x:x/np.sqrt((x**2).mean())
    diesel=norm(bp(las(o+'brum-540398.mp3',1,18).mean(1),65,3200)); vag=norm(bp(las(o+'brum-453419.mp3',10,120).mean(1),110,1800)); luft=bp(las(o+'broms-801435.mp3',1.5).mean(1),300,4500); luft/=abs(luft).max()
    buss=np.interp(np.cumsum(1+.42*fart)%(len(diesel)-1),np.arange(len(diesel)),diesel)*(.4+.6*fart)*.07+np.resize(vag,n)*fart*.035
    for a in br: i=int((a-.4)*SR); buss[i:i+len(luft)]+=luft*.24
    buss=np.repeat(buss[:,None],2,1)*db(-13); m=las(MEL[0]); lagg(mel,np.concatenate([m]*int(np.ceil(n/len(m))))[:n],0,MEL[1])
    h=480; e=np.sqrt((rost[:n//h*h].mean(1).reshape(-1,h)**2).mean(1)); y=0.; du=np.zeros(len(e))
    for i,v in enumerate(np.clip((20*np.log10(e+1e-6)+42)/14,0,1)): y+=(v-y)*(.16 if v>y else .018); du[i]=y
    du=np.interp(np.arange(n),np.arange(len(du))*h,du)[:,None]; mix=rost+ovr+buss*db(-5*du)+mel*db(-2.5*du); k=int(.8*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]; mix[:k]*=np.linspace(0,1,k)[:,None]
    [print(f'{int(a//60)}:{a%60:05.2f} {f}') for a,f in sorted(lista)]
    ut=sys.argv[1]; raw=ut+'.f32'; txt=ut+'.txt'; mix.astype(np.float32).tofile(raw); open(txt,'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in filmer)); inn=['ffmpeg','-hide_banner','-nostats','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
    q=json.loads(re.findall(r'\{[^{}]*\}',subprocess.run(inn+['-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr)[-1])
    subprocess.run(inn+['-f','concat','-safe','0','-i',txt,'-map','1:v','-map','0:a','-c:v','copy','-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']}:linear=true,aresample={SR},alimiter=limit=0.68:level=false",'-c:a','aac','-b:a','192k','-movflags','+faststart',ut],capture_output=True,check=True); os.remove(raw); os.remove(txt)
