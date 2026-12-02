#!/usr/bin/env python3
"""067: toppnormaliserar de delade replikerna till -3 dBFS och skriver längderna till ROST i storyboard/rader.mjs. Originalen: produktion/ljud-original/roster/067."""
import subprocess,re,glob,os
H=os.path.dirname(os.path.abspath(__file__)); R=H+'/../..'; O=R+'/produktion/ljud-original/roster/067'; U=R+'/assets/ljud/roster/badbollen-i-boken'
TA=O+'/malin-tagning-1.mp3'
OM=O+'/om-1.mp3'   # omtagning 30/11: 14 lät "pff", 40 och 41 "plock", 44 "mooms"
EGNA={'27-ett-tva-tre-kasta':(TA,54.82,57.02),'28-plask':(TA,57.08,57.86),   # delaren klippte mitt i "kasta"; tiderna mätta i pauserna
 '14-blas-puh':(OM,0.03,2.32),'40-ett-smultron':(OM,2.62,4.3),'41-tva-smultron':(OM,4.4,6.16),'42-tre-smultron':(OM,6.26,8.1),'44-till-grodan-mums':(OM,8.17,10.6)}
run=lambda a:subprocess.run(a,capture_output=True,text=True,check=True)
# hej då efter det gemensamma receptet (Sanna 2/12): v4-tagningarna i slut-1202, de gamla 46–50 används inte
SL=R+'/produktion/ljud-original/roster/slut-1202'
SLUT=['46-fin-sommardag','47-sova-middag','48-bra-ide','49-da-sager-vi-hej-da','50-hej-da-ankungen','51-hej-da-badbollen','52-hej-da-smultronen','53-hej-da-grodan-vi-ses']
GAMLA={'46-hej-da-ankungen','47-hej-da-badbollen','48-hej-da-smultronen','49-hej-da-grodan','50-vi-ses-snart'}
L={}
for f in sorted(glob.glob(O+'/delat/*.m4a'))+[f'{SL}/67-slut-{i+1}.mp3' for i in range(len(SLUT))]:
    n=os.path.basename(f)[:-4]; n=SLUT[int(n[8:])-1] if n.startswith('67-slut-') else n
    if n in GAMLA: continue
    inn=['-ss',str(EGNA[n][1]),'-to',str(EGNA[n][2]),'-i',EGNA[n][0]] if n in EGNA else ['-i',f]
    v=float(re.search(r'max_volume: ([\d.-]+)',run(['ffmpeg','-hide_banner',*inn,'-af','volumedetect','-f','null','-']).stderr)[1])
    u=f'{U}/{n}.m4a'; run(['ffmpeg','-v','error','-y',*inn,'-af',f'volume={-3-v:.2f}dB,afade=t=in:d=0.01,apad=pad_dur=0.08','-c:a','aac','-b:a','160k',u])
    L[n]=round(float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',u]).stdout),2)
p=H+'/storyboard/rader.mjs'; s=open(p).read()
for n,d in L.items(): s,k=re.subn(rf"\['{n}', [\d.]+,",f"['{n}', {d},",s); assert k==1,n
s=s.replace('UPPSKATTAD = true;   // 0,075 s per tecken tills rösten är inspelad','UPPSKATTAD = false;')
open(p,'w').write(s); print(len(L),'filer',round(sum(L.values()),1),'s')
