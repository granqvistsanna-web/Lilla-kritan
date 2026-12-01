import json,sys
S=sys.argv[1]
A=dict(b='a',bak='186 780',fram='791 735',vev=[433,747],sadelruta=[180,420,490,545],kapa=626,kl0=634,kl1=716,klh=214,klocka=34,bar=735)
B=dict(b='b',bak='185 816',fram='798 772',vev=[432,789],sadelruta=[180,470,490,580],kl0=655,kl1=700,klocka=0,bar=655)
c=dict(S=.82,rikt=1,vr=44,fas=20,luta=3,ben=[0,0],benY=[0,0],benS=[0,0],benv=36,armar=[0,70],armY=-16,hjalm=[14,0,3],s=.97,x=312)
a={**A,**c,'px':40,'py':190,'sx':26,'sy':182,'boll':72,'stner':470,'ror':0,'sadelner':110,'y':765}
b={**B,**c,'px':990,'py':162,'sx':14,'sy':285,'stner':700,'ror':0,'sadelner':0,'y':805,'kapa':655,'boll':0,'bar':655}
json.dump([a,b],open(S+'/k.json','w'))
json.dump([{**a,'fas':f,'rot':f*.8,'S':.52,'px':x,'py':y,**e} for f,x,y,e in ((0,60,20,{}),(90,690,20,{}),(180,1320,20,{}),(270,60,550,{}),(20,690,550,dict(hjalm=[22,130,9],ner=1,min='forvanad')),(20,1320,550,dict(min='jatteglad')))],open(S+'/k2.json','w'))
