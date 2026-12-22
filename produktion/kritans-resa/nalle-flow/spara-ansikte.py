"""Hittar nallens nosplatta, nos och öron i varje bildruta av ett Flow-klipp (grön skärm, utan ansikte).
python3 spara-ansikte.py klipp.mp4 → klipp.npz med alfa-fri mått i klippets px: m (nosplattans mitt), yaw, roll, R"""
import sys, subprocess, numpy as np, cv2
from scipy.ndimage import gaussian_filter1d as g1
def las(f, w=640, h=360):
    b=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={w}:{h}:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(b,np.uint8).reshape(-1,h,w,3)
def matt(x,R0=95.5):
    r,g,b=[x[...,i].astype(int) for i in range(3)]
    ej=(g-np.maximum(r,b))<40
    y0=np.argmax(ej.sum(1)>5)
    kram=((r>225)&(g>185)&(b>130)&(b<g-18)).astype('uint8'); kram[y0+150:]=0
    n,lab,st,_=cv2.connectedComponentsWithStats(kram); i=1+np.argmax(st[1:,4])
    pl=(lab==i).astype('uint8')
    # nosen: mörkt nära plattan, slås ihop med den
    mork=((r+g+b)<230).astype('uint8')&cv2.dilate(pl,np.ones((9,9),'uint8'))
    c,_=cv2.findContours(cv2.morphologyEx(pl|mork,cv2.MORPH_CLOSE,np.ones((5,5),'uint8')),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=cv2.convexHull(max(c,key=cv2.contourArea)); X,Y,W,H=cv2.boundingRect(c)
    m=(X+W/2,Y+H/2)
    rad=np.nonzero(ej[int(m[1])])[0]; L,Rr=rad.min(),rad.max()
    if Rr-L>2.12*R0: Rr=int(L+2*R0)                       # en lyft arm i samma rad som huvudet räknas inte
    # öronens toppar på var sin sida om huvudets mitt
    topp=np.where(ej.any(0),ej.argmax(0),999); mx=(L+Rr)//2
    l=topp[max(L-15,0):mx-15]; h=topp[mx+15:Rr+15]
    tl,th=l.min(),h.min(); xl=max(L-15,0)+np.nonzero(l==tl)[0].mean(); xh=mx+15+np.nonzero(h==th)[0].mean()
    return m[0],m[1],(L+Rr)/2,(Rr-L)/2,np.degrees(np.arctan2(th-tl,xh-xl)),W,H
def spara(f):
    d=np.array([matt(x) for x in las(f)],float); R=np.median(d[[0,1,2,-3,-2,-1],3])
    dx=(d[:,0]-d[:,2]); 
    yaw=np.degrees(np.arcsin(np.clip(dx/(R*1.0),-.9,.9)))
    s=lambda v,k:g1(v,k,mode='nearest')
    return dict(m=np.c_[s(d[:,0],.8),s(d[:,1],.8)],yaw=s(yaw,1.6),roll=s(d[:,4],2.0),R=R,ra=d)
def nos(f,q):
    """nosen (mörka formen i plattan) i 640 x 360-px: n = mitten av nosens underkant, längs huvudets lutning, och nb = bredden"""
    ut=[]
    for i,x in enumerate(las(f,1280,720)):
        mx,my=q['m'][i]*2; x0,y0=int(mx)-85,int(my)-75; r=cv2.GaussianBlur(x[y0:y0+130,x0:x0+170],(0,0),1).astype(int)
        mork=(r.sum(2)<250).astype('uint8'); yy,xx=np.mgrid[:130,:170]; ro=np.radians(q['roll'][i]); hv=-(xx-mx+x0)*np.sin(ro)+(yy-my+y0)*np.cos(ro); mork[(hv>6)|(hv<-58)]=0; mork=cv2.morphologyEx(mork,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19)))   # konturen är smal, nosen tjock
        n,lab,st,c=cv2.connectedComponentsWithStats(mork); k=1+np.argmin(np.hypot(c[1:,0]-(mx-x0+.35*np.sin(np.radians(q['yaw'][i]))*95),c[1:,1]-(my-y0-22))+1e3*(st[1:,4]<300)); Y,X=np.nonzero(lab==k)
        gr=.72*q['roll'][i]; ro=np.radians(gr)   # nosen lutar 0,72 av huvudets spårade lutning (mätt 22/12)
        u=X*np.cos(ro)+Y*np.sin(ro); v=-X*np.sin(ro)+Y*np.cos(ro)
        a,b=np.percentile(u,1),np.percentile(u,99); un=np.percentile(v,99); mi=(a+b)/2
        ut.append([(x0+mi*np.cos(ro)-un*np.sin(ro))/2,(y0+mi*np.sin(ro)+un*np.cos(ro))/2,(b-a)/2,gr])
    d=np.array(ut); s=lambda v,k:g1(v,k,mode='nearest')
    return dict(n=np.c_[s(d[:,0],.8),s(d[:,1],.8)],nb=s(d[:,2],2.),nr=s(d[:,3],1.5),nra=d)
if __name__=='__main__':
    for f in sys.argv[1:]:
        q=spara(f); q.update(nos(f,q)); np.savez(f.replace('.mp4','.npz'),**q)
        print(f,'nosbredd',np.round(q['nb'][::16],1),'nos-m',np.round((q['n']-q['m'])[::16]).astype(int).tolist(),'noslutning',np.round(q['nr'][::16]).astype(int),'noshopp',np.abs(np.diff(q['nra'],axis=0)).max(0).round(1),'R',q['R'],'yaw',np.round(q['yaw'][::16]).astype(int),'roll',np.round(q['roll'][::16]).astype(int),'plattan b',q['ra'][:,5].min(),q['ra'][:,5].max(),'hopp max',np.abs(np.diff(q['ra'][:,:2],axis=0)).max(0))
