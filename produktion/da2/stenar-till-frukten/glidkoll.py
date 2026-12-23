import json,sys,numpy as np
D=json.load(open(sys.argv[1]));U=D['ut'];k=D['k']
if len(sys.argv)>2:
    for h in k['HT']: print(round(h[0]+4.2,2),round(h[1]+4.2,2),*h[2:])
    A=k['A']+4.2
    print('akt3',A,'FL0',A+k['FL0']); print({a:round(b+A,2) for a,b in k['NY'].items() if isinstance(b,(int,float))})
t=np.array([u['t'] for u in U]);cam=np.array([u['kam'] for u in U]);cut=np.r_[True,np.linalg.norm(np.diff(cam,axis=0),axis=1)>.12]
for n,f,r in(('ROSA','rf','ry'),('GUL','lf','ly')):
    F=np.array([u[f] for u in U]);ry=np.degrees(np.unwrap([u[r] for u in U]))
    vis=((abs(F[...,3])<1.02)&(abs(F[...,4])<1.02)).any(1)&(np.array([u['lv'] for u in U]) if n=='GUL' else True)
    y=F[...,1];low=y.min(1);xy=np.r_[np.zeros((1,4)),np.hypot(np.diff(F[...,0],axis=0),np.diff(F[...,2],axis=0))*1000]
    dy=np.r_[0,np.diff(low)*1000];st=(y<low[:,None]+.018)&(abs(dy)<8)[:,None]
    slip=np.where(st,xy,1e4).min(1);slip[slip>6e3]=0;dr=np.r_[0,np.diff(ry)]
    B=((slip>6)|((abs(dr)>1.2)&(abs(dy)<8)))&~cut
    print(n);i=0
    while i<len(t):
        if B[i]:
            j=i
            while j+1<len(t) and (B[j+1] or (j+2<len(t) and B[j+2]) or (j+3<len(t) and B[j+3])) and not cut[j+1]: j+=1
            if j-i>=2: print(f"  {int(t[i]//60)}:{t[i]%60:05.2f}–{int(t[j]//60)}:{t[j]%60:05.2f} glid {slip[i:j+1].sum():.0f} mm (max {slip[i:j+1].max():.0f}/ruta) vrid {ry[j]-ry[i-1]:.0f}° {'fötter i bild' if vis[i:j+1].any() else 'ej i bild'}")
            i=j+1
        else: i+=1
