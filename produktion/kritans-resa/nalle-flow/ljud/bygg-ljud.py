"""Hela ljudet till avsnitt 104 ur ljudlista.md utan de gamla bussljuden (B): bussljud C (Sanna 22/12: "C, lower it a bit") och savannens melodi B i stället (Sanna 22/12: "use melody b instead").
python3 ljud/bygg-ljud.py ljud/ny-mix.wav   → mastrad −14 LUFS. Sedan LJUD=ljud/ny-mix.wav bash satt-ihop.sh ljud   (från nalle-flow/)"""
import re,subprocess,sys,json,glob,os,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; BUSS,MEL=-13.,-19.4; TOT=8051/30      # MEL 4 dB lägre 29/12 (Sanna: "lower music in all kritans resa")
# EN=en|de|pl: språkversionen (../en-karta.mjs): språkets repliker, alla tider omräknade, kortet på språket, och nallens ljud som säger ett svenskt ord utbytta
SPR=os.environ.get('EN'); EN=json.load(open(f'plattor/{SPR}/karta.json')) if SPR else None; fram=till=lambda t:t
if EN: TOT=EN['rutor']/30; KS,KE=zip(*EN['P']); fram=lambda t:np.interp(t,KS,KE); till=lambda t:np.interp(t,KE,KS)
n=int(TOT*SR)
ef=R+'/assets/ljud/effekter/'; o=R+'/produktion/ljud-original/047-buss/'
def las(f,a=0,d=None):
    g=glob.glob(f'{ef}nallerost-a/*/{os.path.basename(f)}'); f=g[0] if g else f   # nallens ljud alltid i röst A, som i bygg-gard.py (Sanna 23/12)
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(float)
db=lambda x:10**(x/20)
# tiderna för bussen, melodin och slutet nedan står på klockan före 22/12 kl. 16. ny() räknar om dem: glidet genom fönstret (0:19,8, +1 s), fikapausen (82,73–154,763) efter zebran (154,763–185,363)
def ny(t):
    if t<19.8: return t
    if t<82.73: return t+1
    if t<154.763: return t+31.6+(t>=144.2)*.4+(t>=147)*.39       # fikapausen: kakaon och "varm mjölk" är längre
    return t-71.03 if t<185.363 else t+1.767
def lagg(ut,x,t,g=0.,fi=0.,fu=0.):
    x=x*db(g); L=len(x); k=np.arange(L)/SR
    if fi: x*=np.minimum(1,k/fi)[:,None]
    if fu: x*=np.clip((L/SR-k)/fu,0,1)[:,None]
    a=int(fram(t)*SR); e=min(n,a+L); ut[a:e]+=x[:e-a]
tid=lambda s:int(s.split(':')[0])*60+float(s.split(':')[1]); tal=lambda s:float(s.replace('−','-').replace(',','.'))
rost,ovr=np.zeros((n,2)),np.zeros((n,2)); lista=open('ljud/ljudlista.md').read(); rader=0
for rad in lista.splitlines():
    c=[q.strip() for q in rad.strip('|').split('|')]
    if len(c)!=8 or not c[3].startswith('`'): continue
    if c[2]=='B' or c[3].startswith('`savann'): continue          # inget savannljud (Sanna 22/12: "remove savanna sound")
    if c[3] in ('`gnagg-gullig-8.m4a`','`brum-gullig-2.m4a`'): continue   # Sanna 27/12: zebrans hej då säger "sweet baby" (1:45, 4:14) och nallens "jaa" (2:02) är borta
    if c[3]=='`fagel-pip-1.m4a`': continue                          # Sanna 27 och 28/12: "odd bird pip". Fåglarna på himlen togs bort 22/12, pipen vid de fem avfärderna blev kvar
    hej='brum-hej-1' in c[3]                                        # kvickare hej (Sanna 22/12: "use another hej hej less slow"): tagning 2, 5,4 dB lägre = samma styrka
    if hej: c[5]='-5,4'
    NY={'`nalle-oj-1.m4a`':('nalle-oj/nalle-oj-5','-6,4')}.get(c[3])     # nallens fasta oj, lika starkt som det gamla
    if NY: c[5]=NY[1]
    if EN and (hej or c[3]=='`nalle-oj-1.m4a`' and SPR!='pl'): NY=(('brum-gullig/brum-gullig-1','-4,7') if SPR=='en' else ('nalle-glad/nalle-glad-2','-8,0')) if hej else ('nalle-ah/nalle-ah-1','-5,1'); hej=False; c[5]=NY[1]     # "hej" blir "Hello!" (en) eller ett glatt hm (de, pl), "oj" blir "åh" (polskan har kvar oj), lika starka
    f=next(p for m in ('../stopp/media/','../utsidan/media/','../intro/media/',R+'/assets/ljud/roster/bussen-till-savannen-fika/',ef+'brum-gullig/',ef+'prassel-tyg/') for p in [m+c[3].strip('`')] if os.path.exists(p)); f=ef+'brum-hej/brum-hej-2.m4a' if hej else ef+NY[0]+'.m4a' if NY else f; t=tid(c[0]); slut=None if c[1]=='filens slut' else t+fram(tid(c[1]))-fram(t) if EN else tid(c[1])
    if EN and c[2]=='Malin': f=f"{R}/assets/ljud/roster/bussen-till-savannen-{SPR}/{EN['malin'].pop(0)}.m4a"; c[5]='0'
    if 'savannmatta' in f:                                          # mattan är 81 s: loopas, annars tyst från zebran (så var det i originalet)
        if 'matta' not in globals(): q=las(f); k=SR; w=np.linspace(0,np.pi/2,k)[:,None]; matta=q[:-k].copy(); matta[:k]=q[:k]*np.sin(w)+q[-k:]*np.cos(w)
        x=matta[(int(tal(c[4])*SR)+np.arange(int((slut-t)*SR)))%len(matta)]
    else: x=las(f,tal(c[4]),slut-t if slut else None)
    lagg(rost if c[2]=='Malin' else ovr,x,t,tal(c[5]),tal(c[6]),tal(c[7])); rader+=1
# kritövergången efter introt (verktyg/kritovergang/skarv.sh; fikapausen har raka klipp): fyra kritdrag och ett swoosh; börjar 0,9 s före skarven
for t in (10.-.9,):
    for i,d in enumerate((0,.185,.37,.555),1): lagg(ovr,las(f'{ef}skrrrrt-kort/skrrrrt-kort-{i}.m4a'),t+d,-10)
    lagg(ovr,las(ef+'swoosh/swoosh-1.m4a'),t+.98,-14.4)
lagg(ovr,las(R+'/assets/ljud/musik/kritans-resa/resa-jingel-f.m4a'),ny(259.90)+4.46-7.52,-9,.2,.5)      # sista slaget på kortets klocka, som i bygg-gard.py
lagg(ovr,las(f'kort/kort-resa-{SPR}.mp4' if EN else 'kort/kort-resa.mp4'),ny(259.90))
# bussen: farten och gasen ur tabellen "När bussen kör och står"
pf,pg=[],[]                                                       # brytpunkter (t, fart), (t, gas)
F=lambda *p:pf.extend(p); G=lambda *p:pg.extend(p)
F((0,0),(1.2,0),(2,.6),(6.9,.6),(7.5,0),(10.,.7),(11.8,0)); G((0,.1),(1.2,.1),(1.6,.8),(6.5,.6),(7.2,.1),(10,.4),(10.6,.1))
def stopp(kor,broms,sta,kryp,krypslut,tut,slut):
    F((kor,1),(broms,1),(sta,0),(kryp,0),(kryp+.5,.22),(krypslut-.4,.22),(krypslut,0),(tut,0),(tut+3.2,1),(slut,1)); G((kor,.7),(broms-.1,.7),(broms+.2,.1),(kryp-.1,.1),(kryp+.4,.5),(krypslut-.6,.4),(krypslut-.1,.1),(tut,.1),(tut+.4,1),(tut+3.1,1),(tut+3.7,.7),(slut,.7))
F((21.9,0)); G((21.9,.1),(22.3,1))
stopp(23.6,26.6,28.6,30.97,32.97,46.52,52.75); stopp(52.8,55.8,57.8,60.34,62.74,76.46,82.7)
# fikapausen 82,73–154,77 (../fika): bromsar, står, och kör igen på tutet (2:32,65)
F((83.13,1),(85.13,0),(152.75,0),(154.25,1)); G((82.73,.7),(83.03,.7),(83.33,.1),(152.65,.1),(153.05,1),(154.7,.7))
F((154.763,1),(157.763,1),(159.763,0),(162.863,0),(163.333,.22),(164.633,.22),(165.063,0),(168.003,0),(168.803,.4),(175.513,.4),(176.313,0),(178.883,0),(182.083,1),(185.313,1)); G((154.763,.7),(157.633,.7),(157.933,.1),(162.733,.1),(163.233,.5),(164.433,.4),(164.933,.1),(167.933,.1),(168.333,.7),(169.333,.5),(175.433,.5),(175.733,.1),(178.833,.1),(179.233,1),(181.933,1),(182.533,.7),(185.313,.7))
stopp(185.363,188.363,190.363,191.863,194.263,212.183,218.583)
F((218.633,1),(234.683,1),(237.183,0)); G((218.633,.7),(234.533,.7),(234.833,.1))
T=till(np.arange(n)/SR); pf,pg=(sorted((ny(a),b) for a,b in q) for q in (pf,pg)); fart=np.interp(T,*zip(*pf)); gas=np.interp(T,*zip(*pg))
varv=1+.42*fart                                                   # växlar upp en gång när den kör i väg
for tut in map(ny,(21.9,46.52,76.46,152.75,178.883,212.183)): varv+=np.interp(T,(tut,tut+1.35,tut+1.6,tut+3.45,tut+3.7,tut+5),(0,.42,.0,.16,0,0))
pa=np.interp(T,[*map(ny,(0,1.2,1.7,7.2,8.,9.95,10.1,85.2,87.2,152.2,152.7,237.6,238.2))],(0,0,.8,.8,0,0,1,1,.12,.12,1,1,0))          # motorn nästan tyst i fikapausen, av vid framkomsten
bp=lambda x,l,h:sosfiltfilt(butter(2,[l,h],'bandpass',fs=SR,output='sos'),x); norm=lambda x:x/np.sqrt((x**2).mean()); mono=lambda f,a=0,d=None:las(f,a,d).mean(1)
def slinga(x,t=1.):
    k=int(t*SR); w=np.linspace(0,np.pi/2,k); y=x[:-k].copy(); y[:k]=x[:k]*np.sin(w)+x[-k:]*np.cos(w); return y
diesel=norm(bp(slinga(mono(o+'brum-540398.mp3',1,18)),65,3200)); vag=norm(bp(slinga(mono(o+'brum-453419.mp3',10,120),2.),110,1800))
p=np.cumsum(varv)%(len(diesel)-1); buss=np.interp(p,np.arange(len(diesel)),diesel)*(.35+.65*gas)*.07+np.resize(vag,n)*fart*.035; buss*=pa
luft=bp(mono(o+'broms-801435.mp3',1.5),300,4500); luft/=abs(luft).max()
for t in map(ny,(11.5,28.2,57.4,84.73,159.363,189.963,237.233)): a=int(fram(t)*SR); buss[a:a+len(luft)]+=luft*.24
buss=np.repeat(buss[:,None],2,1)*db(BUSS)
mel=np.zeros((n,2)); m=las(R+'/assets/ljud/musik/kritans-resa/savannen/savann-badd-a-lang.m4a',0,250.+TOT-8051/30); lagg(mel,m,9.9,MEL,1.2,3.5)    # efter introjingeln, ut före slutjingeln (4:17)
# bussen och melodin ger plats åt Malin
h=480; e=np.sqrt((rost[:n//h*h].mean(1).reshape(-1,h)**2).mean(1)); y=0.; du=np.zeros(len(e))
for i,v in enumerate(np.clip((20*np.log10(e+1e-6)+42)/14,0,1)): y+=(v-y)*(.16 if v>y else .018); du[i]=y
du=np.interp(np.arange(n),np.arange(len(du))*h,du)[:,None]; buss*=db(-5*du); mel*=db(-2.5*du)
mix=rost+ovr+buss+mel; k=int(.5*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]
for namn,s in (('malin',rost),('ovrigt',ovr),('buss',buss),('melodi',mel)):
    print(f'{namn:7}',*(f'{q}:{20*np.log10(np.sqrt((s[int(tid(q)*SR):int((tid(q)+1)*SR)]**2).mean())+1e-6):.0f}' for q in ('0:16','0:25','0:36','0:43','1:20','1:44','2:16','2:51','3:35','3:46','4:06')))
ut=sys.argv[1]; raw=ut+'.f32'; mix.astype(np.float32).tofile(raw); inn=['ffmpeg','-hide_banner','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
q=json.loads(re.findall(r'\{[^{}]*\}',subprocess.run(inn+['-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr)[-1])
subprocess.run(inn+['-af',f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={q['input_i']}:measured_TP={q['input_tp']}:measured_LRA={q['input_lra']}:measured_thresh={q['input_thresh']}:offset={q['target_offset']}:linear=true,aresample={SR},alimiter=limit=0.68:level=false",'-c:a','pcm_s24le',ut],capture_output=True,check=True); os.remove(raw)
print('rader',rader,'fore mastring',q['input_i'],'LUFS')
