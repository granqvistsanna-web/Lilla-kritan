"""Nallen i 108 Bussen till bondgården: samma recept som lagg-pa.py, med tiderna ur plattor/gard-<del>.json (gard/plattor.sh skriver dem).
python3 lagg-pa-gard.py <del> film/ut.mp4 [ruta0 ruta1]      del: vagen-in kon grisen honan fika lamm-a lamm-ute lamm-b slut
python3 lagg-pa-gard.py <del> stillbild.png <sekund>          en bild"""
import sys,json,subprocess,importlib.util,os,numpy as np,cv2
sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
J=lambda n:json.load(open(f'plattor/gard-{n}.json')); titta,lugn,bortat,andas,tittafram=L.titta,L.lugn,L.bortat,L.andas,L.tittafram; skutt=lambda t,a,h=38:-h*np.sin(np.pi*np.clip((t-a)/.46,0,1))+7*np.sin(np.pi*np.clip((t-a-.46)/.24,0,1))
def stopp(namn,fore,mer):
    """fore: när nallen vände sig mot fönstret i stoppet före, räknat från det här stoppets början (så att vändningen fortsätter över klippet)"""
    q=J(namn); T=q['tid']; k2,k3=T['k2'],T['k3']
    return {**dict(film='gard-'+namn,kam='gard-'+namn,undan=780,nara=(k2,k3),
      klipp=[(0,bortat(fore),'klipp'),(6.5,titta('buss-1',7.6,.9,4.2),'klipp'),(k2,lugn(k2),'klipp'),(k3,titta('buss-3',k3,2.6,3.7,k3+2.45,5.15),'klipp'),(k3+4.15,lugn(k3+4.15),'mjuk'),(k3+5.45,bortat(k3+5.45),'mjuk')],
      glad=[(T['pop']+.1,T['pop']+1.6),(k3+.5,k3+2.4)],blink=[7.4,9.4,T['handl']+.6,k3-.9,k3+2.34,k3+4.5]),**mer(T,k2,k3)}
def vilar(t0):
    """från hönans hej då till rullgardinen: ett enda lugnt andetag framifrån över klippet, i exakt vila i båda ändar. t0: delens start på hönans klocka"""
    g=andas(J('honan')['tid']['k3']+4.15,J('honan')['slut']+J('fika')['tid']['ner0']-.1); return lambda t:g(t+t0)
def delen(n):
    n=n.removeprefix('gard-')      # språkversionernas namn (en-karta.mjs)
    if n=='vagen-in': return {**L.DELAR['vagen_in'],'film':'lager/gard-vagen-in'}
    nasta=lambda f:J(f)['tid']['k3']+5.45-J(f)['slut']
    if n=='kon':        # nallen tuggar också: Flow-klippet tuggar (huvudet vickar), och munnen mal och kinderna putar ut i kod
        def mer(T,a,b): return dict(tugg=(a+.25,b-.35,.62),glad=[(T['pop']+.1,T['pop']+1.6),(b-.5,b),(b+.5,b+2.4)],bryn=[(b-.5,'glad'),(b+1.,'av')])
        d=stopp(n,-2.3,mer); a=d['nara'][0]; d['klipp'][2]=(a,L.fram('tuggar',a,14/24),'klipp'); return d
    if n=='grisen':     # nallen hoppar två gånger på sätet (Flow-klippet hoppar)
        d=stopp(n,nasta('kon'),mer=lambda T,a,b:dict(glad=[(T['pop']+.1,T['pop']+1.6),(a+1.2,b),(b+.5,b+2.4)],forv=(T['handl']+.9,T['handl']+2.3),bryn=[(T['handl']+.8,'hapen'),(T['handl']+2.3,'av'),(a+1.2,'glad'),(b-.6,'av')])); a=d['nara'][0]; d['klipp'][2]=(a,L.fram('hoppar',a,14/24,1.25),'klipp'); return d
    if n=='honan':      # ingen närbild (k2 = k3): nallen är glad åt kycklingen och vinkar av hönan
        # ingen vändning mot fönstret efter hönan: fikat börjar med att han är inne i bussen, så han sitter kvar framåt i samma lugna andetag (Sanna 27/12)
        d=stopp(n,nasta('grisen'),mer=lambda T,a,b:dict(glad=[(T['pop']+.1,T['pop']+1.6),(T['kyck']+.8,b+2.4)],bryn=[(T['kyck']+.5,'glad'),(a,'av')])); d['klipp']=d['klipp'][:-2]+[(d['klipp'][-2][0],vilar(0.),'mjuk')]; d['blink'].append(J(n)['slut']-.6); return d
    if n=='fika':
        q=J(n); F={**q['tid'],'sakslut_2':q['tid']['klunk']}; d=L.fikan(F,'gard-fika',round(-nasta('honan')*24)); V0,V2,V3,K=F['fakta_0']+.1,F['liv_1']-.05,F['inn_2']-.1,F['ko_0']
        d['klipp']=[(0,vilar(J('honan')['slut']),'klipp')]+d['klipp'][2:]; d['blink']+=[5.6,8.0]
        d['klipp']=[(V2,tittafram(V2,V3),'mjuk') if abs(a-V2)<1e-6 else (V0,andas(V0,K),'mjuk') if abs(a-V0)<1e-6 else (a,g,m) for a,g,m in d['klipp']]      # andas: i exakt vila när kon kommer
        # nallen tittar på kon vid höstacken, och är glad en kort stund när ladan fylls i
        d['klipp'].append((K,tittafram(K,F['inn_1']-.2),'mjuk')); d['klipp'].sort(key=lambda k:k[0]); d['blunda']=[(F['fakta_0'],K-.3)]
        d['glad']=[(a,F['pop_2']+1.6) if abs(a-F['pop_2'])<1e-6 else (a,b) for a,b in d['glad']]+[(F['upp_1']+.8,F['sakslut_1']-.6),(F['mjolk']+1.,F['tack']-.3)]; return d
    if n=='lamm-a':     # bussen stannar: nallen vänder sig in från fönstret och blir häpen
        f=J('fika'); k0=round((f['slut']-f['tid']['upp0']-.2)*24)
        def in_(t): k=k0-24*1.35*t; return ('aker-loop',(k-88)/24) if k>=88 else ('slut-tur',max(k,0)/24)
        a=k0/24/1.35; return dict(film='gard-lamm-a',kam='gard-lamm-a',klipp=[(0,in_,'klipp'),(a,lugn(a),'mjuk')],glad=[],blink=[a+.9],forv=(a-.1,a+.8),bryn=[(a-.1,'hapen'),(a+.8,'av')])
    if n=='lamm-ute': T=J(n)['tid']; return dict(film='lager/gard-lamm-ute',ute=1e9,klipp=[(0,titta('buss-3',T['hel']-1,2.4,3.7),'klipp')],glad=[(T['skutt'],T['slut'])],blink=[T['hel']+1.5,T['hel']+4])
    if n=='lamm-b':
        q=J(n); a,b=q['tid']['k2'],q['tid']['k3']
        return dict(film='gard-lamm-b',kam='gard-lamm-b',undan=780,nara=(a,b),klipp=[(0,titta('buss-1',.4,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,b+2.05,5.15),'klipp'),(b+3.75,lugn(b+3.75),'mjuk'),(b+4.9,bortat(b+4.9),'mjuk')],glad=[(1.4,3.4),(a+.9,b),(b+.7,b+2.2)],blink=[.7,a+.4,b+4.1],bryn=[(a+.8,'glad'),(b-.5,'av')])
    if n=='slut':
        T=J(n)['tid']; a,h,c=T['nara'],T['hel'],T['nalle']
        return dict(film='lager/gard-slut',ute=1e9,iris=c,klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
          glad=[(.4,2.6),(T['stopp']+.7,T['stopp']+2.4),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.2,14.,a+1.1,T['da']+.8,c+.35])
if __name__=='__main__':
    n,ut=sys.argv[1:3]; d=L.klart(delen(n))
    if ut.endswith('.png'): j=round(float(sys.argv[3])*30); pp=L.plattor(d,max(j/30-.001,0)); cv2.imwrite(ut,L.bild(d,L.las_en(pp),j)[...,::-1]); [p.kill() for p in pp]; sys.exit()
    j0,j1=(int(x) for x in (sys.argv[3:5] or (0,99999))); pp=L.plattor(d,max(j0/30-.001,0))
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-an','-vf','scale=out_range=tv:out_color_matrix=smpte170m,format=yuv420p,setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','15','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
    j=j0
    while j<j1 and (x:=L.las_en(pp)): e.stdin.write(L.bild(d,x,j).tobytes()); j+=1
    [p.kill() for p in pp]; e.stdin.close(); e.wait(); print(n,'rutor',j0,j)
