"""Hela ljudet till avsnitt 108 Bussen till bondgården: Malin och effekterna ur plattor/gard-<del>.json, introt och vägen in ur ljudlista.md, bussljud C som i bygg-ljud.py.
python3 ljud/bygg-gard.py ut.wav [melodi.m4a dB]     (från nalle-flow/)  → mastrad −14 LUFS. Ingen melodi förrän Sanna har godkänt en.
AVSNITT=isen ger 106 Bussen till isen, med stoppens tider ur bygg-is.py. AVSNITT=djungeln ger 107 ur bygg-djungel.py. AVSNITT=isen EN=en|de|pl: språkversionen vid omräknade tider (../en-karta.mjs <språk> isen); utan EN är allt som förut."""
import re,subprocess,sys,json,os,glob,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; ef=R+'/assets/ljud/effekter/'; ro=R+'/assets/ljud/roster/bussen-till-bondgarden/'; o=R+'/produktion/ljud-original/047-buss/'; KORT='kort/kort-resa.mp4'   # resans eget prenumerera-kort (kort/bygg.sh)
DELAR=['kon','grisen','honan','fika','lamm-a','lamm-ute','lamm-b','slut']; D=os.environ.get('TIDER','plattor'); J={d:json.load(open(f'{D}/gard-{d}.json')) for d in DELAR}
if os.environ.get('AVSNITT')=='isen':
    q={}; exec(open('ljud/bygg-is.py').read().split('\ndef las(')[0],q); ro=q['ro']; DELAR=['salen','raven','valen','fika','isbjornen','slut']; J={d:q['STOPP'][d] for d in DELAR}; J['slut']['tid']=q['Z']
if os.environ.get('AVSNITT')=='djungeln':
    q={'__name__':'djungeln'}; exec(open('ljud/bygg-djungel.py').read(),q); ro=q['ro']; DELAR=['grodan','apan','sengangaren','fika','papegojan','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='floden':      # 110 ur bygg-flod.py
    q={'__name__':'floden'}; exec(open('ljud/bygg-flod.py').read(),q); ro=q['ro']; DELAR=['strutsen','noshorningen','krokodilen','fika','flodhasten','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='hagen':      # 122 ur bygg-hagen.py
    q={'__name__':'hagen'}; exec(open('ljud/bygg-hagen.py').read(),q); ro=q['ro']; DELAR=['hasten','ankan','hunden','fika','geten','slut']; J={d:q['STOPP'][d] for d in DELAR}
V=0.; MADA=os.environ.get('AVSNITT')=='madagaskar'      # 123 ur bygg-mada.py. V: rad 01b före åkningen in, allt efter den kommer V senare. Före inspelningen hoppas Malins filer över
if MADA:
    q={'__name__':'madagaskar'}; exec(open('ljud/bygg-mada.py').read(),q); ro=q['ro']; V=2.2; DELAR=['lemuren','flamingon','geckon','fika','kameleonten','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='havet':      # 120 ur bygg-hav.py, som 124
    q={'__name__':'havet'}; exec(open('ljud/bygg-hav.py').read(),q); ro=q['ro']; MADA=True; DELAR=['krabban','skoldpaddan','blackfisken','fika','delfinen','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='paris':      # 124 ur bygg-paris.py, med rad 01b och utan Malins filer som 123
    q={'__name__':'paris'}; exec(open('ljud/bygg-paris.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['duvan','katten','karusellen','fika','tornet','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='kopenhamn':      # 126 ur bygg-kopenhamn.py, som 124
    q={'__name__':'kopenhamn'}; exec(open('ljud/bygg-kopenhamn.py').read(),q); ro=q['ro']; V=q['VILA']; MADA=True; DELAR=['masen','cykeln','svanen','fika','bron','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='tokyo':      # 129 ur bygg-tokyo.py, som 124
    q={'__name__':'tokyo'}; exec(open('ljud/bygg-tokyo.py').read(),q); ro=q['ro']; V=q['VILA']; MADA=True; DELAR=['karpen','taget','glasogonfageln','fika','korsbarstraden','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='stockholm':      # 127 ur bygg-stockholm.py, som 124
    q={'__name__':'stockholm'}; exec(open('ljud/bygg-stockholm.py').read(),q); ro=q['ro']; V=q['VILA']; MADA=True; DELAR=['koltrasten','globen','bavern','fika','farjan','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='berlin':      # 128 ur bygg-berlin.py, som 124
    q={'__name__':'berlin'}; exec(open('ljud/bygg-berlin.py').read(),q); ro=q['ro']; V=q['VILA']; MADA=True; DELAR=['sparven','sparvagnen','vildsvinet','fika','stenbjornen','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='washington':      # 130 ur bygg-washington.py, som 124
    q={'__name__':'washington'}; exec(open('ljud/bygg-washington.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['tvattbjornen','vitahuset','gasen','fika','washingtontornet','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='brasilia':      # 131 ur bygg-brasilia.py, som 124
    q={'__name__':'brasilia'}; exec(open('ljud/bygg-brasilia.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['tukanen','katedralen','trebagsbron','fika','kapybaran','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='kapstaden':      # 132 ur bygg-kapstaden.py, som 124
    q={'__name__':'kapstaden'}; exec(open('ljud/bygg-kapstaden.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['parlhonan','fyren','klippgravlingen','fika','taffelberget','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='london':      # 134 ur bygg-london.py, som 124
    q={'__name__':'london'}; exec(open('ljud/bygg-london.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['korpen','roda-bussen','pelikanen','fika','klocktornet','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='polen':      # 141 ur bygg-polen.py, som 124
    q={'__name__':'polen'}; exec(open('ljud/bygg-polen.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['storken','malade-huset','visenten','fika','draken','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='australien':      # 138 ur bygg-australien.py, som 124
    q={'__name__':'australien'}; exec(open('ljud/bygg-australien.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['koalan','sjon','nabbdjuret','fika','kangurun','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='sydpolen':      # 119 ur bygg-sydpolen.py, som 124
    q={'__name__':'sydpolen'}; exec(open('ljud/bygg-sydpolen.py').read(),q); ro=q['ro']; V=0.; MADA=True; DELAR=['albatrossen','sjoelefanten','spackhuggaren','fika','pingvinerna','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='rom':      # 135 ur bygg-rom.py, som 124
    q={'__name__':'rom'}; exec(open('ljud/bygg-rom.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['svalan','fontanen','hagern','fika','colosseum','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='helsingfors':      # 137 ur bygg-helsingfors.py, som 124
    q={'__name__':'helsingfors'}; exec(open('ljud/bygg-helsingfors.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['doppingen','domkyrkan','uttern','fika','isbrytaren','slut']; J={d:q['STOPP'][d] for d in DELAR}
if os.environ.get('AVSNITT')=='oslo':      # 136 ur bygg-oslo.py, som 124
    q={'__name__':'oslo'}; exec(open('ljud/bygg-oslo.py').read(),q); ro=q['ro']; V=2.2; MADA=True; DELAR=['domherren','skeppet','radjuret','fika','hoppbacken','slut']; J={d:q['STOPP'][d] for d in DELAR}
if MADA: V=float(re.search(r'VILA: f64 = ([\d.]+)',open(f"../stopp/src/{dict(madagaskar='mada',havet='hav').get(os.environ['AVSNITT'],os.environ['AVSNITT']+'_vag')}.rs").read())[1])      # vilan i vägen in står bara i Rust
SPR=os.environ.get('EN'); EN=json.load(open('plattor/%s/karta-%s.json'%(SPR,dict(isen='is').get(os.environ['AVSNITT'],os.environ['AVSNITT'])))) if SPR else None; fram=till=lambda t:t      # svensk filmtid -> språkets, och tillbaka
if EN: KS,KE=zip(*EN['P']); fram=lambda t:np.interp(t,KS,KE); till=lambda t:np.interp(t,KE,KS); ro=ro[:-1]+f'-{SPR}/'; KORT=f'kort/kort-resa-{SPR}.mp4'
lang=lambda a,l:fram(a+l)-fram(a) if EN else l                      # en längd i svensk tid från a
HEJ=(ef+'brum-gullig/brum-gullig-1.m4a','-6,4') if SPR=='en' else (ef+'nalle-glad/nalle-glad-2.m4a','-11,5'); OJ={'nalle-oj/nalle-oj-5':('nalle-ah/nalle-ah-1',.8)} if SPR in ('en','de') else {}
if SPR: OJ|={'nalle-hejda/nalle-hejda-1':('nalle-glad/nalle-glad-2',-7.3),'nalle-hejda/nalle-hejda-2':('nalle-glad/nalle-glad-1',-5.),'nalle-hejda/nalle-hejda-3':('nalle-glad/nalle-glad-2',-6.5),'nalle-hej/nalle-hej-1':('nalle-glad/nalle-glad-1',-6.),'nalle-mums/nalle-mums-1':('nalle-nojd/nalle-nojd-1',.4),'nalle-tack/nalle-tack-1':('nalle-glad/nalle-glad-1',-11.9)}      # svenska ord (hej då, mums, tack i 107) blir ordlösa på andra språk, lika starka
# HEJ och OJ: nallens "hej" och "oj" på språket (som i bygg-ljud.py), lika starka i röst A
db=lambda x:10**(x/20); tid=lambda s:int(s.split(':')[0])*60+float(s.split(':')[1]); tal=lambda s:float(s.replace('−','-').replace(',','.'))
def las(f,a=0,d=None):
    g=glob.glob(f'{ef}nallerost-a/*/{os.path.basename(f)}'); f=g[0] if g else f   # nallens ljud alltid i röst A (ljud/nallerost.py, Sanna 23/12)
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(float)
langd=lambda f:float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip(' ,\n'))
# var varje del börjar i filmen
VI=10.; t=VI+14.6+V; ST={}
for d in DELAR: ST[d]=t; t+=J[d]['slut']
SLUT=t; TOT=fram(SLUT)+langd(KORT); n=int(TOT*SR); rost,ovr,mel=(np.zeros((n,2)) for _ in range(3))
def lagg(ut,x,t,g=0.,fi=0.,fu=0.):
    x=x*db(g); k=np.arange(len(x))/SR
    if fi: x*=np.minimum(1,k/fi)[:,None]
    if fu: x*=np.clip((len(x)/SR-k)/fu,0,1)[:,None]
    a=int(fram(t)*SR); e=min(n,a+len(x)); ut[a:e]+=x[:e-a]
tidslista=[]
# introt och vägen in: samma effekter som i 104, utan de gamla bussljuden, savannljudet och Malin
for rad in open('ljud/ljudlista.md').read().splitlines():
    c=[q.strip() for q in rad.strip('|').split('|')]
    if len(c)!=8 or not c[3].startswith('`') or c[2] in ('B','Malin') or 'savann' in c[3] or tid(c[0])>=VI+14.6: continue
    f=next(m+c[3].strip('`') for m in ('../utsidan/media/','../intro/media/','intro/media/','../stopp/media/') if os.path.exists(m+c[3].strip('`')))
    if 'leksakstut' in f and os.environ.get('AVSNITT')=='kopenhamn': f=ef+q['BUSSTUT']+'.m4a'      # 126 har ett eget tut (Sanna 28/12)
    if 'brum-hej-1' in f: f,c[5]=HEJ if EN else (ef+'brum-hej/brum-hej-2.m4a','-5,4')
    a=tid(c[0]); a+=V*(a>=VI+4.9); lagg(ovr,las(f,tal(c[4]),None if c[1]=='filens slut' else lang(a,min(tid(c[1]),VI+14.6)-a)),a,tal(c[5]),tal(c[6]),tal(c[7])); tidslista.append((a,'  '+os.path.basename(f)))
import glob
def malin(f,a,g=0.):
    if MADA and not os.path.exists(f): return
    lagg(rost,las(f),a,g); tidslista.append((a,'MALIN '+os.path.basename(f)))
for a,f in q['malin']('vagen-in-'+os.environ['AVSNITT'] if os.environ['AVSNITT'] in ('havet','australien','oslo','rom','helsingfors','london','polen','sydpolen','kapstaden','brasilia','washington','berlin','paris','stockholm','tokyo','kopenhamn') else 'vagen-in-madagaskar') if MADA else [(a,os.path.basename(glob.glob(ro+nr+'-*.m4a')[0])[:-4]) for a,nr in ((2.2,'01'),(5.9,'02'),(11.1,'03'),(13.2,'04'))]: malin(f'{ro}{f}.m4a',VI+a)
for d in DELAR:
    for a,f,*g in J[d]['malin']: malin(f'{ro}{f}.m4a',ST[d]+a,*g)
    for a,f,g,*l in J[d]['eff']: f,g=(OJ[f][0],g+OJ[f][1]) if f in OJ else (f,g); l=[lang(ST[d]+a,x) for x in l]; 'jingel' in f or lagg(ovr,las(f'{ef}{f}.m4a',0,*l),ST[d]+a,g,0.,.4 if l else 0.); tidslista.append((ST[d]+a,'  '+f))
for i,x in enumerate((0,.185,.37,.555),1): lagg(ovr,las(f'{ef}skrrrrt-kort/skrrrrt-kort-{i}.m4a'),VI-.9+x,-10)
lagg(ovr,las(ef+'swoosh/swoosh-1.m4a'),VI+.08,-14.4)
IR=ST['slut']+J['slut']['tid']['iris']; j=las(R+'/assets/ljud/musik/kritans-resa/resa-jingel-f.m4a'); jt=till(fram(SLUT)+4.46-7.52) if 'resa' in KORT else IR-1.; lagg(ovr,j if 'resa' in KORT else j[:int((SLUT-IR+1.)*SR)],jt,-9,.2,.5);   # resans kort: jingeln går hela vägen, sista slaget (7,52 s) på klockan (4,46 s in i kortet)
lagg(ovr,las(KORT),SLUT)
# bussen: fart och gas
pf=[(0,0),(1.2,0),(2,.6),(6.9,.6),(7.5,0),(VI,.7),(VI+1.8,0)]; pg=[(0,.1),(1.2,.1),(1.6,.8),(6.5,.6),(7.2,.1),(VI,.4),(VI+.6,.1)]; TUT=[VI+12.9+V]; BR=[VI+1.8]
for d in DELAR:
    a=ST[d]; b0,b1=J[d]['broms']
    if b1>0: pf+=[(a+b0,1),(a+b1,0)]; pg+=[(a+b0-.1,.7),(a+b0+.2,.1)]; BR.append(a+b1)
    if J[d]['tut']<1e3: TUT.append(a+J[d]['tut'])
for a in TUT: pf+=[(a,0),(a+3.2,1)]; pg+=[(a,.1),(a+.4,1),(a+3.1,1),(a+3.7,.7)]
T=till(np.arange(n)/SR); fart,gas=(np.interp(T,*zip(*sorted(p))) for p in (pf,pg)); varv=1+.42*fart
for a in TUT: varv+=np.interp(T,(a,a+1.35,a+1.6,a+3.45,a+3.7,a+5),(0,.42,0,.16,0,0))
f0,f1,av=ST['fika']+J['fika']['broms'][1],ST['fika']+J['fika']['tut'],ST['slut']+J['slut']['broms'][1]
pa=np.interp(T,(0,1.2,1.7,7.2,8.,9.95,10.1,f0,f0+2,f1-.5,f1,av+.4,av+1),(0,0,.8,.8,0,0,1,1,.12,.12,1,1,0))
bp=lambda x,l,h:sosfiltfilt(butter(2,[l,h],'bandpass',fs=SR,output='sos'),x); norm=lambda x:x/np.sqrt((x**2).mean()); mono=lambda f,a=0,d=None:las(f,a,d).mean(1)
def slinga(x,t=1.): k=int(t*SR); w=np.linspace(0,np.pi/2,k); y=x[:-k].copy(); y[:k]=x[:k]*np.sin(w)+x[-k:]*np.cos(w); return y
diesel=norm(bp(slinga(mono(o+'brum-540398.mp3',1,18)),65,3200)); vag=norm(bp(slinga(mono(o+'brum-453419.mp3',10,120),2.),110,1800))
buss=(np.interp(np.cumsum(varv)%(len(diesel)-1),np.arange(len(diesel)),diesel)*(.35+.65*gas)*.07+np.resize(vag,n)*fart*.035)*pa
luft=bp(mono(o+'broms-801435.mp3',1.5),300,4500); luft/=abs(luft).max()
for a in BR: i=int((fram(a)-.4)*SR); buss[i:i+len(luft)]+=luft*.24
buss=np.repeat(buss[:,None],2,1)*db(-13)
MUSIK=-4.   # hela serien: melodin 4 dB lägre än nivåerna i satt-ihop-*.sh (Sanna 2026-12-29: "lower music in all kritans resa")
if len(sys.argv)>2: m=las(sys.argv[2]); m=np.concatenate([m]*int(np.ceil((fram(IR)-fram(9.9))*SR/len(m)))); lagg(mel,m[:int((fram(jt)+.5-fram(9.9))*SR)],9.9,float(sys.argv[3])+MUSIK,1.2,3.5)
for d in DELAR:      # melodin sänks från a till b (svensk deltid), valfritt per stopp: 110:s bubbla mot rutan
    if 'dampa' in J[d]: a,b,g=J[d]['dampa']; mel*=db(np.interp(T,(ST[d]+a-.6,ST[d]+a,ST[d]+b,ST[d]+b+1.2),(0,g,g,0)))[:,None]
for d in DELAR:      # sanka: melodin och bussen g dB lägre från a till b, flera gånger om det behövs (127: koltrasten sjunger)
    for a,b,g in J[d].get('sanka',()): w=db(np.interp(T,(ST[d]+a-.5,ST[d]+a,ST[d]+b,ST[d]+b+.8),(0,g,g,0)))[:,None]; mel*=w; buss=buss*w
h=480; e=np.sqrt((rost[:n//h*h].mean(1).reshape(-1,h)**2).mean(1)); y=0.; du=np.zeros(len(e))
for i,v in enumerate(np.clip((20*np.log10(e+1e-6)+42)/14,0,1)): y+=(v-y)*(.16 if v>y else .018); du[i]=y
du=np.interp(np.arange(n),np.arange(len(du))*h,du)[:,None]; mix=rost+ovr+buss*db(-5*du)+mel*db(-2.5*du); k=int(.5*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]
print('delar',{d:round(a,2) for d,a in ST.items()},'slut',round(SLUT,2),'film',round(TOT,2)); [print(f'{int(a//60)}:{a%60:05.2f} {f}') for a,f in sorted(tidslista)]
ut=sys.argv[1]; raw=ut+'.f32'; mix.astype(np.float32).tofile(raw); inn=['ffmpeg','-hide_banner','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
q=json.loads(re.findall(r'\{[^{}]*\}',subprocess.run(inn+['-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr)[-1])
subprocess.run(inn+['-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']}:linear=true,aresample={SR},alimiter=limit=0.68:level=false",'-c:a','pcm_s24le',ut],capture_output=True,check=True); os.remove(raw)
