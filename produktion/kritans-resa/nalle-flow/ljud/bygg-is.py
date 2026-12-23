"""Ljudet till stoppen i 106 Bussen till isen (förhandsvisning per stopp): Malin, effekterna och bussljud C som i bygg-ljud.py.
python3 ljud/bygg-is.py salen ljud/salen.wav      (från nalle-flow/). Tiderna: STOPP=salen TIDER=1 i ../stopp. Melodin är inte gjord än."""
import re,subprocess,sys,json,os,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; ef=R+'/assets/ljud/effekter/'; ro=R+'/assets/ljud/roster/bussen-till-isen/'; o=R+'/produktion/ljud-original/047-buss/'
db=lambda x:10**(x/20)
STOPP=dict(salen=dict(slut=29.69,broms=(3,5),tut=23.21,
  malin=[(5.35,'05-vem-ar-det'),(10.88,'06-en-sal'),(13.09,'07-salen-glider'),(15.49,'08-vad-sot-salen-ar'),(21.64,'09-hej-da-salen'),(23.91,'10-nu-aker-vi-2')],
  # tid, fil, dB
  eff=[(2.3,'blubb/blubb-3',-6),(7.80,'plask/plask-1',-12),(8.80,'landa-mjuk/landa-mjuk-1',-10),(10.18,'pop/pop-2',-3.1),(10.23,'glimt/glimt-1',-7),(10.34,'sal/sal-1',-9),
       (12.60,'is-glid/is-glid-3',0),(22.76,'brum-gullig/brum-gullig-8',-12.4),(23.21,'leksakstut/leksakstut-2',-6)]))
STOPP['raven']=dict(slut=34.27,broms=(3,5),tut=27.78,
  malin=[(5.35,'11-vem-ar-det-2'),(11.09,'12-en-vit-rav'),(12.73,'12b-raven-fryser-inte'),(17.76,'13-raven-dyker'),(22.91,'14-nallen-hoppar'),(26.27,'15-hej-da-raven'),(28.48,'16-nu-aker-vi-3')],
  eff=[(7.72,'sno-duns/sno-duns-1',-14),(8.55,'knarr-sno/knarr-sno-3',-9),(10.39,'pop/pop-2',-3.1),(10.44,'glimt/glimt-1',-7),(10.42,'rav-gullig/rav-gullig-1',-7),(18.45,'sno-dyk/sno-dyk-1',-7),(19.75,'sno-duns/sno-duns-2',-11),(20.31,'rav-gullig/rav-gullig-2',-7),
       (21.61,'nalle-oj/nalle-oj-5',-11),(24.63,'nalle-fniss/nalle-fniss-4',-14),(27.33,'rav-gullig/rav-gullig-3',-9),(27.78,'leksakstut/leksakstut-2',-6)])
STOPP['valen']=dict(slut=34.14,broms=(3,5),tut=27.57,
  malin=[(1.9,'28-dar-ar-havet'),(5.35,'29-vatten-vem-ar-det'),(11.63,'30-en-val'),(13.80,'31-valen-blaser-fakta'),(21.95,'32-nallen-blaser'),(26.06,'33-hej-da-valen'),(28.27,'34-nu-aker-vi-5')],
  eff=[(0.4,'vagor/vagor-1',4),(3.35,'slang-spruta/slang-spruta-1',-22),(5.72,'slang-spruta/slang-spruta-1',-20),(6.6,'vagor/vagor-3',4),(8.55,'plask-stor/plask-stor-3',-13),(9.2,'nalle-wow/nalle-wow-2',-13),
       (10.93,'pop/pop-2',-3.1),(10.98,'glimt/glimt-1',-7),(10.84,'val/val-1',-10),(13.28,'pschhh/pschhh-2',8),(13.32,'slang-spruta/slang-spruta-2',-17),(17.68,'pschhh/pschhh-2',3),(17.72,'slang-spruta/slang-spruta-2',-20),(20.57,'puff/puff-1',0),(21.65,'puff/puff-3',1),(24.13,'nalle-glad/nalle-glad-2',-13),
       (26.33,'plask-stor/plask-stor-2',-15),(27.57,'leksakstut/leksakstut-2',-6),(28.18,'vagor/vagor-2',5)])
# ingen vind (Sanna 22/12: inga platsljud, stopp 1-3 har inga). isbjorn-brum-1 = nalle-brum-2 sänkt 3 halvtoner
STOPP['isbjornen']=dict(slut=36.45,broms=(3,5),tut=30.29,
  malin=[(1.9,'35-nu-snoar-det'),(5.35,'36-en-nos-vem-ar-det'),(12.58,'37-en-isbjorn'),(15.01,'38-precis-som-nallen'),(18.27,'39-isbjornen-nosen'),(23.82,'40-nos-mot-nos'),(28.67,'41-hej-da-isbjornen'),(30.99,'42-nu-aker-vi-6')],
  eff=[(7.72,'knarr-sno/knarr-sno-3',-16),(8.55,'sno-duns/sno-duns-1',-10),(9.05,'sno-duns/sno-duns-2',-12),(9.75,'sno-duns/sno-duns-2',-18),(10.15,'knarr-sno/knarr-sno-1',-8),(11.88,'pop/pop-2',-3.1),(11.93,'glimt/glimt-1',-7),
       (14.15,'nalle-undrar/nalle-undrar-1',-18.3),(17.7,'knarr-sno/knarr-sno-2',-8),(19.75,'duns/duns-1',-20),(21.95,'nalle-nojd/nalle-nojd-1',-14),(22.8,'isbjorn-brum/isbjorn-brum-1',-11),
       (27.2,'knarr-sno/knarr-sno-4',-12),(29.95,'brum-gullig/brum-gullig-8',-14),(30.29,'leksakstut/leksakstut-2',-6)])
# fikapausen: tiderna ur plattor/fika-is-tider.txt (fika/src/main.rs, PLATS=isen), nivåerna som 104:s fikapaus
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-is-tider.txt'))}
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),
  malin=[(F['paus'],'17a-bussen-tar-paus'),(F['vill'],'17b-vill-du-fika'),(F['kul'],'17c-ja-vad-kul'),(F['rit0_0']-.1,'17-kritan-ritar'),(F['fraga_0'],'18-vad-blir-det'),(F['namn_0'],'19-en-snoflinga'),(F['fakta_0'],'20-snon-ar-kall'),
         (F['fraga_1'],'21-vad-blir-det-nu'),(F['namn_1'],'22-ett-isberg'),(F['fakta_1'],'23-isberget-ar-stort'),(F['fraga_2'],'24-och-vad-blir-det-nu'),(F['namn_2'],'25-ett-isflak'),(F['fakta_2'],'26-har-vilar-salen'),
         (F['dricker'],'26b-nallen-dricker-varm-mjolk',2),(F['tack'],'27a-tack-kritan'),(F['aker'],'27-nu-aker-vi-4')],
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['liv_0']+.15,'huttra/huttra-1',-13),(F['liv_1']+.3,'glimt/glimt-1',-7),(F['pop_2']+.05,'blubb/blubb-1',-2),(F['liv_2']-.05,'plask/plask-1',-14),(F['liv_2']+1.1,'landa-mjuk/landa-mjuk-1',-10),(F['liv_2']+1.2,'blubb/blubb-2',-6),(F['klunk'],'slurp/slurp-5',-14)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))]+[(F['pop_0']+.05,'glimt/glimt-1',-7)])
# slutet: tiderna ur plattor/slut-is.json (../stopp/src/slut_isen.rs), nivåerna som 108:s slut. Motorn stängs av när bussen är framme (av)
Z=json.load(open('plattor/slut-is.json')); O=Z['ord']; ZL=[1.09,1.,.96,1.22]
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,
  malin=[(Z['sett'],'43-vad-mycket-vi-sett')]+list(zip(O,('44-salen','45-raven','46-valen','47-isbjornen','48-snon','49-isberget','50-och-isflaket')))
        +[(Z['framme'],'51-framme'),(Z['tack'],'52-tack-bussen'),(Z['fin'],'53-vilken-fin-resa'),(Z['da'],'54-da-sager-vi-hej-da'),(Z['plats'],'55-hej-da-isen'),(Z['hejda'],'56-hej-da-nallen')],
  eff=[(t-.25,'pop/pop-2',-6) for t in O]
      +[(O[0]+ZL[0]-.05,'sal/sal-2',-9),(O[1]+ZL[1]-.05,'rav-gullig/rav-gullig-2',-6),(O[2]-1.35,'plask-stor/plask-stor-3',-18),(O[2]-.45,'slang-spruta/slang-spruta-2',-21),(O[2]+ZL[2]-.05,'val/val-2',-10),(O[3]+ZL[3]-.05,'isbjorn-brum/isbjorn-brum-1',-12),
        (O[4]-.2,'glimt/glimt-1',-8),(O[5]-.2,'glimt/glimt-1',-8),(O[6]-.2,'blubb/blubb-1',-3),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-1',-12),
        (Z['nick']+.12,'rav-gullig/rav-gullig-3',-11),(Z['nick']+.25,'slang-spruta/slang-spruta-2',-23),(Z['hejda']+1.98,'brum-gullig/brum-gullig-8',-12.4),
        (Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
def las(f,a=0,d=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).astype(float)
def lagg(ut,x,t,g=0.): a=int(t*SR); e=min(len(ut),a+len(x)); ut[a:e]+=x[:e-a]*db(g)
S=STOPP[sys.argv[1]]; n=int(S['slut']*SR); rost,ovr=np.zeros((n,2)),np.zeros((n,2))
for t,f,*g in S['malin']: lagg(rost,las(f'{ro}{f}.m4a'),t,*g)
for t,f,g,*d in S['eff']:
    x=las(f'{ef}{f}.m4a',0,*d)
    if d: k=int(.4*SR); x[-k:]*=np.linspace(1,0,k)[:,None]       # avkortad: tonas ut
    lagg(ovr,x,t,g)
# bussen (bussljud C, samma recept som bygg-ljud.py)
T=np.arange(n)/SR; (b0,b1),tut=S['broms'],S['tut']
fart=np.interp(T,(0,b0,b1,tut,tut+3.2),(1,1,0,0,1)); gas=np.interp(T,(0,b0-.1,b0+.2,tut,tut+.4,tut+3.1,tut+3.7),(.7,.7,.1,.1,1,1,.7))
varv=1+.42*fart+np.interp(T,(tut,tut+1.35,tut+1.6,tut+3.45,tut+3.7,tut+5),(0,.42,0,.16,0,0))
bp=lambda x,l,h:sosfiltfilt(butter(2,[l,h],'bandpass',fs=SR,output='sos'),x); norm=lambda x:x/np.sqrt((x**2).mean()); mono=lambda f,a=0,d=None:las(f,a,d).mean(1)
def slinga(x,t=1.): k=int(t*SR); w=np.linspace(0,np.pi/2,k); y=x[:-k].copy(); y[:k]=x[:k]*np.sin(w)+x[-k:]*np.cos(w); return y
diesel=norm(bp(slinga(mono(o+'brum-540398.mp3',1,18)),65,3200)); vag=norm(bp(slinga(mono(o+'brum-453419.mp3',10,120),2.),110,1800))
buss=np.interp(np.cumsum(varv)%(len(diesel)-1),np.arange(len(diesel)),diesel)*(.35+.65*gas)*.07+np.resize(vag,n)*fart*.035
if 'tyst' in S: buss*=np.interp(T,S['tyst'],(1,.12,.12,1))      # motorn nästan tyst medan bussen vilar
if 'av' in S: buss*=np.interp(T,(S['av'],S['av']+.6),(1,0))
luft=bp(mono(o+'broms-801435.mp3',1.5),300,4500); luft/=abs(luft).max(); a=int((b1-.4)*SR); buss[a:a+len(luft)]+=luft*.24
buss=np.repeat(buss[:,None],2,1)*db(-13)
h=480; e=np.sqrt((rost[:n//h*h].mean(1).reshape(-1,h)**2).mean(1)); y=0.; du=np.zeros(len(e))
for i,v in enumerate(np.clip((20*np.log10(e+1e-6)+42)/14,0,1)): y+=(v-y)*(.16 if v>y else .018); du[i]=y
buss*=db(-5*np.interp(np.arange(n),np.arange(len(du))*h,du)[:,None])
mix=rost+ovr+buss; k=int(.3*SR); mix[:k]*=np.linspace(0,1,k)[:,None]; mix[-k:]*=np.linspace(1,0,k)[:,None]
ut=sys.argv[2]; raw=ut+'.f32'; mix.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',raw,'-af',f'loudnorm=I=-15:TP=-1.5:LRA=11,aresample={SR}',ut],check=True); os.remove(raw)
for t,f,g,*_ in S['eff']: x=las(f'{ef}{f}.m4a')*db(g); print(f'{t:6.2f} {f:32} topp {20*np.log10(abs(x).max()+1e-9):.0f} dB')
