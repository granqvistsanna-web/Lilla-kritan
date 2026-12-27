"""Mjukare ögon när nallen vänder sig mot fönstret och tillbaka (Sanna 27/12: "polish nalle eyes movement on turn away"). Slås på med en rad,
`import ogon_mjuka; ogon_mjuka.pa(L)`, efter att lagg-pa.py lästs in som L (108 gör det i lagg-pa-gard.py). Utan den raden är allt som förut.
Samma rad gäller resorna där fframes ritar nallen (nalle-tabell.py, från 120): tabellen får de nya ögonen och pekar på klipp/720/slut-tur-mjuk.mp4 (spara(), redan gjort).
- vändningen bort (slut-tur): bortre ögat var övermålat i ruta 42 och kom tillbaka i 43, och vid bytet till Flows ögon (ruta 37) bytte det storlek, färg och plats i ett steg
- dubbla nallar i mjuka skarvar (klart)
- buss-1, buss-3 och slut-tur: ögonens väg slätas, flytten in från konturen går jämnt i stället för i steg, och ögonen går en dryg ruta före huvudet"""
import numpy as np,cv2
BYTE=37; KLAMP={37:.78,38:.84,39:.9}; FLOW=(34,18,12); FORE=1.3                 # Flows bortre öga smalnas av först; FORE: rutor före huvudet
def gauss(x,s):
    n=int(4*s+1); k=np.exp(-.5*(np.arange(-n,n+1)/s)**2); k/=k.sum(); x=np.asarray(x,float); p=np.pad(x,[(n,n)]+[(0,0)]*(x.ndim-1),'edge')
    return np.apply_along_axis(lambda v:np.convolve(v,k,'valid'),0,p)
def oga(x,x0,x1,mask=False):
    """mitten och bredden av det mörka ögat i kolumnerna x0–x1 (1280-px), i 640-px"""
    r=x[205:300,x0:x1].astype(int); m=(r.sum(2)<150).astype('uint8'); m[:,:2]=m[:,-2:]=0; n,l,st,c=cv2.connectedComponentsWithStats(m); k=1+int(np.argmax(st[1:,4])); mitt=np.array([c[k][0]+x0,c[k][1]+205])/2
    if not mask: return mitt,st[k,2]/2
    h=np.zeros(x.shape[:2],'uint8'); Y,X=np.nonzero(l==k); cv2.fillConvexPoly(h,cv2.convexHull(np.c_[X+x0,Y+205].astype(np.int32)),1); return mitt,h
def smal(x,x0,x1,k):
    """ögat lyfts ut, pälsen fylls i och ögat läggs tillbaka k gånger så brett: konturen och nosen rörs inte"""
    c,m=oga(x,x0,x1,True); c=c*2; runt=cv2.dilate(m,np.ones((3,7),'uint8')); bak=cv2.inpaint(x,runt,4,cv2.INPAINT_TELEA)
    A=np.array([[k,0,c[0]*(1-k)],[0,1,0]]); w=lambda y:cv2.warpAffine(y,A,(x.shape[1],x.shape[0]),flags=cv2.INTER_CUBIC)
    a=np.clip(cv2.GaussianBlur(w(cv2.dilate(m,np.ones((3,3),'uint8')).astype(np.float32)),(0,0),.8),0,1)[...,None]; x[:]=np.where(runt[...,None]>0,bak*(1-a)+w(x)*a,x).clip(0,255).astype(np.uint8)
def pa(L):
    rutor0,drag0,laget0=L.rutor,L.drag,L.laget; B={}; V={}; fart=[0.]
    def slut():
        if 'im' not in V:
            x=rutor0('slut-tur').copy(); f=L.S.las('klipp/720/vander-sig.mp4',1280,720)[38]; x[42][:,775:]=f[:,775:]
            V['nara']=oga(x[BYTE],600,700); V['fjarr']=oga(x[BYTE],745,800); V['fart']=[oga(x[BYTE+1],600,725)[0]-V['nara'][0],oga(x[BYTE+1],745,810)[0]-V['fjarr'][0]]
            for i,k in KLAMP.items(): smal(x[i],745+3*(i-37),802+4*(i-37),k)
            V['im']=x
        return V['im']
    ru=L.rutor=lambda n:slut() if n=='slut-tur' else rutor0(n)
    def bana(n,q):
        """per ruta: nära och bortre ögat mot nosplattans mitt (med flytten in från konturen) och bortre ögats bredd"""
        if n in B: return B[n]
        x=ru(n); N=BYTE if n=='slut-tur' else len(x); k=x.shape[2]/640; R=float(q['R']); a=[]; ut=[]
        for i in range(N):
            og,_,gr=drag0(q,i,n); _,al=L.nyckla(x[i]); hel=(cv2.GaussianBlur(al,(0,0),1.25*k)>.56).astype('uint8'); dj=cv2.distanceTransform(hel,cv2.DIST_L2,5)/k
            u=np.array([np.cos(np.radians(gr)),np.sin(np.radians(gr))]); C=og[1][0].copy(); s=0.
            while s<.6*R and dj[int(C[1]*k),int(C[0]*k)]<6.4*og[1][1]+7.3: C=C-.25*u; s+=.25
            a.append([*(og[0][0]-q['m'][i]),*(og[1][0]-q['m'][i]),og[0][1],og[1][1]]); ut.append((s,*u))
        a=gauss(a,1.6); ut=np.array(ut); s=ut[:,0]; s=np.array([s[max(i-3,0):i+4].max() for i in range(N)]); a[:,2:4]-=gauss(s,1.8)[:,None]*ut[:,1:]
        if n=='slut-tur':                                          # de sista rutorna glider in i Flows ögon: plats, fart och bredd
            for j,o in ((0,'nara'),(2,'fjarr')):
                m0=q['m'][BYTE]; mal=V[o][0]-m0; f=V['fart'][j//2]-(q['m'][BYTE+1]-m0)
                for i in range(N-10,N): w=(i-(N-11))/11; w=w*w*(3-2*w); a[i,j:j+2]=a[i,j:j+2]*(1-w)+(mal-f*(BYTE-i)*.7)*w
            for i in range(N-10,N): w=(i-(N-11))/11; a[i,5]=a[i,5]*(1-w)+V['fjarr'][1]*KLAMP[BYTE]/12.8*w; a[i,4]=a[i,4]*(1-w)+V['nara'][1]/12.8*w
        B[n]=a; return a
    def drag(q,i,n):
        og,ki,gr=drag0(q,i,n)
        if n not in ('buss-1','buss-3','slut-tur') or n=='slut-tur' and i>=BYTE: return og,ki,gr
        a=bana(n,q); f=FORE*float(np.clip(fart[0],-1,1))
        if n=='slut-tur': f*=np.clip((BYTE-4-i)/8,0,1); ki=[ki[0],(ki[1][0],ki[1][1]*np.clip((BYTE-1-i)/8,0,1))]      # bortre kinden smalnar av före bytet
        v=[np.interp(i+f,np.arange(len(a)),a[:,c]) for c in range(6)]; m=q['m'][i]
        return [(m+v[0:2],v[4]),(m+v[2:4],v[5])],ki,gr
    L.drag=drag
    brun=L.BRUN
    def laget(d,namn,kt,t):
        g=next((g for a,g,_ in reversed(d['klipp']) if a<=t+1e-3 and g(t)[0]==namn),None); fart[0]=0. if g is None else (g(t+.02)[1]-g(t-.02)[1])/.04 if g(t-.02)[0]==g(t+.02)[0]==namn else 0.
        w=np.clip((round(kt*24)-(BYTE-10))/9,0,1) if namn=='slut-tur' else 0; L.BRUN=tuple(b+(f-b)*w for b,f in zip(brun,FLOW))      # samma mörka färg som Flows ögon vid bytet
        return laget0(d,namn,kt,t)
    L.laget=laget; L.slut_tur=slut; klart0=L.klart
    def klart(d):
        """inga dubbla nallar i de mjuka skarvarna (som 108 vid 2:39): klippet före skarven är framme i sin viloruta när övertoningen börjar. buss-3 vilar först från ruta 164, andningen i ruta 0"""
        d=klart0(d); K=d['klipp']
        for k in range(1,len(K)):
            T,(n,kt)=K[k][0],K[k-1][1](K[k][0]); r=kt*24
            if K[k][2]!='mjuk' or T<d['ute']: continue
            if n=='buss-3' and 140<r<163: mal,tid=166/24,min(2.,T-K[k-1][0])
            elif n=='andas' and r>6: mal,tid=0.,min(1.3,T-max(K[k-1][0],d['ute']))
            else: continue
            def g(t,g0=K[k-1][1],T=T,mal=mal,tid=tid,skift=mal-kt): e=L.mjuk((t-T+tid)/tid); m,x=g0(t); return m,x+skift*e if mal else x*(1-e)
            K[k-1]=(K[k-1][0],g,K[k-1][2])
        return d
    L.klart=klart
    L.hitta_tabell=lambda n:L.hitta(n)+('-mjuk' if n=='slut-tur' else '')      # fframes (nalle-tabell.py): Rust läser klippet från disk och ritar alltid ögonen i BRUN
def spara():
    """klipp/720/slut-tur-mjuk.mp4 för fframes: slut-tur med de rättade rutorna, och Flows ögon ljusnade till BRUN vid bytet (ruta 37), tillbaka till sin egen färg på sju rutor.
    Körs så: python3 -c "import ogon_mjuka; ogon_mjuka.spara()" (klart 27/12)"""
    import importlib.util,subprocess
    sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L); pa(L); x=L.slut_tur(); d=np.array(L.BRUN,float)-FLOW; c=[None,None]
    for i in range(BYTE,BYTE+7):
        for j,(a,b) in enumerate(((600+4*(i-BYTE),700+5*(i-BYTE)),(745+3*(i-BYTE),802+4*(i-BYTE)))):
            if j and i>BYTE+4: continue                              # bortre ögat är på väg bakom nosen
            _,m=oga(x[i],a,b,True); v=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3),'uint8')).astype(np.float32),(0,0),1)[...,None]*np.clip((200-x[i].astype(float).sum(2,keepdims=True))/80,0,1)
            x[i]=np.clip(x[i]+v*d*(1-(i-BYTE)/7),0,255).astype(np.uint8)
    e=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1280x720 -r 24 -i - -an -c:v libx264 -crf 10 -pix_fmt yuv420p klipp/720/slut-tur-mjuk.mp4'.split(),stdin=subprocess.PIPE); e.stdin.write(x.tobytes()); e.stdin.close(); e.wait(); return x
