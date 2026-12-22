"""python3 gor-lista.py  → ljudlista.md: var varje ljudspår i 104 ligger, ur scenernas egen kod (lista/, Rust), och när bussen kör och står."""
import re, subprocess, collections
START=dict(intro=0,**{'vagen-in':10},giraffen=23.6,lejonet=52.8,formleken=82+22/30,zebran=133+25/30,elefanten=164+13/30,slut=197.7); SLUT=238+29/30
NAMN={'intro':'Introt','vagen-in':'Vägen in','giraffen':'Stopp 1, giraffen','lejonet':'Stopp 2, lejonet','formleken':'Formleken','zebran':'Stopp 3, zebran','elefanten':'Stopp 4, elefanten','slut':'Slutet'}
BUSS=('buss-brum','buss-skrammel','leksak-broms','buss-dorr','hjul-rull'); TUT='leksakstut'
langd=list(START.items())+[('pren',SLUT)]
ut=subprocess.run(['cargo','run','--release','-q'],cwd='lista',capture_output=True,text=True).stdout
del_=None; spar=collections.defaultdict(list)
for r in ut.splitlines():
    if r.startswith('#'): del_=r[1:]; continue
    m=re.search(r'file: "(.*?)", range: Second\((.*?)\)\.\.(Eof|Second\((.*?)\)), .*gain_db: (.*?),.*fade_in: (.*?), fade_out: (.*?),.*offset: (.*?),',r)
    f,a,e,e2,g,fi,fo,o=m.groups(); spar[del_].append((float(a),None if e=='Eof' else float(e2),f,float(o),float(g),float(fi),float(fo)))
k=lambda s:f'{int(s//60)}:{s%60:05.2f}'; n=lambda x:f'{x:.2f}'.replace('.',',')
# bussen, stoppens egna tider (TIDER=1 i ../../stopp): tut, slut, krypningen, rullningen
STOPP=dict(giraffen=(22.82,29.2,(7.47,9.27),None),lejonet=(23.56,29.93,(7.64,9.84),None),zebran=(24.02,30.6,(8.20,10.20),(13.24,20.75)),elefanten=(26.72,33.27,(6.60,8.80),None))
b=[]
def rad(d,a,e,t): b.append((START[d]+a,START[d]+e,t))
rad('intro',1.46,7.46,'kör över klotet (introt)'); rad('vagen-in',0,1.8,'rullar in och bromsar, sett utifrån'); rad('vagen-in',1.8,11.9,'står still (motorn på tomgång)'); rad('vagen-in',11.9,13.6,'tutar och kör i väg (full fart 1,5 s senare)')
for d,(tut,slut,kr,ru) in STOPP.items():
    rad(d,0,3,'kör'); rad(d,3,5,'bromsar, står still vid slutet'); rad(d,5,kr[0]-.1,'står'); rad(d,kr[0]-.1,kr[1]+.1,'kryper ca 40 px (djuret kliver fram)')
    if ru: rad(d,kr[1]+.1,ru[0],'står'); rad(d,ru[0],ru[1]+.8,'rullar sakta (fart 0,4), zebran travar bredvid; upp på 0,8 s, ner på 0,8 s'); rad(d,ru[1]+.8,tut+.1,'står')
    else: rad(d,kr[1]+.1,tut+.1,'står')
    rad(d,tut+.1,tut+1.6,'tutar och kör i väg, full fart vid slutet'); rad(d,tut+1.6,slut,'kör')
rad('slut',0,16.05,'kör, sett utifrån'); rad('slut',16.05,18.55,'bromsar, står still vid slutet'); rad('slut',18.55,19.35,'står, motorn stängs av (dörrens pschhh i början)'); rad('slut',19.35,41.27,'står, motorn av')
L=['# Ljudlista, 104 Bussen till savannen','',
 'Alla ljudspår i avsnittet på filmens klocka (min:s), ur scenernas egen kod (`python3 gor-lista.py` skriver om listan). Bilden i Flow-versionen har exakt samma tider som `avsnitt-104.mp4`. dB är nivån före mastringen, offset är var i filen spåret börjar.','',
 '**B** = bussljud som det nya bussljudet ska ersätta. Tutet (T) och allt annat ligger kvar. Filerna ligger i `media/` i respektive scen (`../intro`, `../utsidan`, `../stopp`).','',
 '## När bussen kör och står','','| från | till | längd | bussen |','|---|---|---|---|']
L+=[f'| {k(a)} | {k(e)} | {n(e-a)} s | {t} |' for a,e,t in sorted(b)]
L+=['','Inifrån bussen: 0:19,8–0:23,6 och alla fyra stoppen. Utifrån: introt, 0:10–0:19,8 och slutet. I formleken (1:22,73–2:13,83) syns ingen buss.','',
 '## Ljud som läggs på när delarna fogas ihop','','- **0:09,1–0:11,2** och kring **1:22,73** och **2:13,83**: kritövergången (`skrrrrt-kort-1` till `-4` och `swoosh-1`, −10 dB, `verktyg/kritovergang/skarv.sh`). Före skarven tonas ljudet ut 0,5 s, efter den in 0,1 s.',
 f'- **{k(197.7+38.3)}**: jingeln `resa-jingel-f.m4a`, −9 dB, in 0,2 s, fram till slutet (toningen ut de sista 0,5 s).',f'- **{k(SLUT)}–{k(245+20/30)}**: prenumerera-kortet med sitt eget ljud (`produktion/youtube/prenumerera/prenumerera.mp4`).',
 '- Sist mastras allt till −14 LUFS och −1,5 dBTP (`avsnitt/104-bussen-till-savannen/film/satt-ihop.sh`). Den färdiga filmens ljud är alltså en blandning: för att byta bussljudet mixas spåren i listan om utan B-raderna.','']
for (d,a0),(_,e0) in zip(langd,langd[1:]):
    L+=[f'## {NAMN[d]}, {k(a0)}–{k(e0)}','','| start | slut | | fil | offset | dB | in | ut |','|---|---|---|---|---|---|---|---|']
    for a,e,f,o,g,fi,fo in sorted(spar[d],key=lambda x:(x[0],x[2])):
        ty='B' if f.startswith(BUSS) else 'T' if f.startswith(TUT) else 'Malin' if f.startswith('malin') else ''
        L.append(f"| {k(a0+a)} | {'filens slut' if e is None else k(a0+min(e,e0-a0))} | {ty} | `{f}` | {n(o)} | {n(g).replace('-','−')} | {n(fi)} | {n(fo)} |")
    L.append('')
open('ljudlista.md','w').write('\n'.join(L)); print({d:len(v) for d,v in spar.items()})
