import json,sys,numpy as np
D=json.load(open(sys.argv[1])); U=D['ut']; k=D['k']
if len(sys.argv)<3: print({a:b for a,b in k.items() if a not in('NY','HT')}); print(json.dumps(k['NY'])); print([[round(h[0]+k['INTRO'],2),round(h[1]+k['INTRO'],2),*h[2:]] for h in k['HT']])
t=np.array([u[0] for u in U]); cam=np.array([u[9] for u in U]); cut=np.r_[0,np.linalg.norm(np.diff(cam,axis=0),axis=1)]
for n,o in(('ROSA',1),('GUL',4)):
    q=np.array([u[o] for u in U]); p=np.array([u[o+1] for u in U]); d=np.r_[0,2*np.degrees(np.arccos(np.clip(abs((q[1:]*q[:-1]).sum(1)),0,1)))]; m=np.r_[0,np.linalg.norm(np.diff(p,axis=0),axis=1)*1000]
    print(n)
    for i in range(3,len(t)-3):
        g=np.median(np.r_[d[i-3:i],d[i+1:i+4]]); h=np.median(np.r_[m[i-3:i],m[i+1:i+4]])
        if d[i]>max(2.5,2.2*g+1) or m[i]>max(20,2.2*h+8): print(f"  {t[i]:.2f} vrid {d[i]:.1f} (grannar {g:.1f}) flytt {m[i]:.0f} mm ({h:.0f}){'  KLIPP' if cut[i]>.25 else ''}")
