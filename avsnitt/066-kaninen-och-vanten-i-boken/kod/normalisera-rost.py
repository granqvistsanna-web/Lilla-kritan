#!/usr/bin/env python3
"""Bevara originalen, korrigera två skarvar och toppnormalisera 066:s röstfiler."""
import concurrent.futures, json, re, shutil, subprocess, tempfile
from pathlib import Path

EP=Path(__file__).resolve().parents[1]
ROOT=EP.parents[1]
OUT=ROOT/'assets/ljud/roster/kaninen-och-vanten-i-boken'
ORIG=ROOT/'produktion/ljud-original/roster/066'
BACKUP=ORIG/'delat-fore-normalisering'
BACKUP.mkdir(exist_ok=True)
inter=json.loads((EP/'ljud/kallintervall.json').read_text())
inter[12]['slut']=inter[13]['start']=26.45
inter[20]['slut']=inter[21]['start']=42.28
# Sanna 30/11: skarvar som låg mitt i ord, flyttade till de uppmätta pauserna i tagningen.
for n,t in [(7,16.38),(10,21.42),(14,27.65),(16,33.87),(19,39.99)]:inter[n-1]['slut']=inter[n]['start']=t
OMSKURNA=('07-','08-','10-','11-','13-','14-','15-','16-','17-','19-','20-','21-','22-')
def run(args):return subprocess.run(args,capture_output=True,text=True,check=True)
def one(row):
    name=row['fil'];file=OUT/(name+'.m4a');backup=BACKUP/file.name
    if not backup.exists():shutil.copy2(file,backup)
    with tempfile.TemporaryDirectory(prefix='kritan066-') as td:
        wav=Path(td)/'rad.wav'
        if name.startswith(OMSKURNA):
            source=['-ss',str(row['start']),'-t',str(row['slut']-row['start']),'-i',str(ORIG/'malin-tagning-1.mp3')]
        else:source=['-i',str(backup)]
        run(['ffmpeg','-v','error','-y',*source,'-af','silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06','-c:a','pcm_s16le',str(wav)])
        dur=float(run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(wav)]).stdout)
        meter=run(['ffmpeg','-hide_banner','-i',str(wav),'-af','volumedetect','-f','null','-']).stderr
        peak=float(re.search(r'max_volume: ([\d.-]+)',meter).group(1));gain=-3-peak
        temp=Path(td)/'klar.m4a'
        # Den korta toningen tar bort klick vid sammanhängande tal. Slutordet är kvar före toningen.
        filt=f'volume={gain:.3f}dB,afade=t=in:d=0.012,afade=t=out:st={max(0,dur-0.018):.5f}:d=0.018,apad=pad_dur=0.10'
        run(['ffmpeg','-v','error','-y','-i',str(wav),'-af',filt,'-c:a','aac','-b:a','160k',str(temp)])
        shutil.copy2(temp,file)
        return {'fil':name,'forra_toppen':peak,'gain_db':round(gain,3),'ordkontroll':'se delning-kontroll.log; omtag 71 kvarstår'}
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:results=list(pool.map(one,inter))
(EP/'ljud/normalisering.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
(EP/'ljud/kallintervall.json').write_text(json.dumps(inter,ensure_ascii=False,indent=2))
print(f'{len(results)} filer normaliserade. Obehandlade delningar sparade i {BACKUP}.')
