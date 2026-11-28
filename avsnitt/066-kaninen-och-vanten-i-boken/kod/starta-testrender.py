#!/usr/bin/env python3
"""Kör avsnittets testrender när datorns andra bokrenderingar är klara."""
import json,os,re,subprocess,time
from pathlib import Path

EP=Path(__file__).resolve().parents[1]
ROOT=EP.parents[1]
PROV=EP/'prov'
PROV.mkdir(exist_ok=True)
STATUS=PROV/'testrender-status.json'
LOG=PROV/'testrender.log'

def status(lage,**extra):
    STATUS.write_text(json.dumps({'lage':lage,'pid':os.getpid(),'tid':time.strftime('%Y-%m-%dT%H:%M:%S%z'),'logg':str(LOG),**extra},ensure_ascii=False,indent=2))

def andra_renderingar():
    output=subprocess.check_output(['ps','-axo','pid=,comm=,args='],text=True)
    found=[]
    for line in output.splitlines():
        row=line.strip().split(None,2)
        if len(row)==3 and Path(row[1]).name=='node' and re.search(r'(?:^|/)(?:render-delat|render)\.m?js(?:\s|$)',row[2]):
            found.append({'pid':int(row[0]),'kommando':row[2]})
    return found

if STATUS.exists():
    previous=json.loads(STATUS.read_text())
    if previous.get('lage') in ['vantar','renderar']:
        try:
            os.kill(previous['pid'],0)
            raise SystemExit('En testrender är redan köad eller igång. Se prov/testrender-status.json.')
        except ProcessLookupError:pass

while True:
    other=andra_renderingar()
    if not other:break
    status('vantar',andra=other)
    print(f'Väntar på {len(other)} andra renderprocesser; gör ny kontroll om 10 s.',flush=True)
    time.sleep(10)

cmd=['node','verktyg/render-delat.mjs',str(EP/'scener/boken'),'--snabb','--bitar','4','--samtidigt','2']
with LOG.open('w') as log:
    child=subprocess.Popen(cmd,cwd=ROOT,stdout=log,stderr=subprocess.STDOUT)
    status('renderar',render_pid=child.pid,kommando=cmd)
    print('Testrender startad: fyra delar, högst två samtidigt.',flush=True)
    result=child.wait()
status('klar' if result==0 else 'fel',exitkod=result,film=str(EP/'scener/boken/boken.mp4'))
print('Testrender klar.' if result==0 else f'Testrender avbruten med felkod {result}. Se loggen.',flush=True)
raise SystemExit(result)
