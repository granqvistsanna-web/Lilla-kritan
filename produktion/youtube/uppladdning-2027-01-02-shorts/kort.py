"""Sätter de 77 korten till schemalagd med datum och länk, i en enda ändring på grenen data."""
import json, os, sys
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../../../verktyg'); sys.argv=['feedback.py']
import feedback as F
R=json.load(open(H+'/resultat.json')); P={k:json.load(open(f'{H}/serve/{k}.json')) for k in R}
def fn(d):
    for k,i in R.items():
        c=d[P[k]['kort']]; assert c['status'] in ('klar','schemalagd'),k
        c.update(status='schemalagd',publish=P[k]['date']+' '+P[k]['time'],youtube='https://youtube.com/shorts/'+i)
F.mutate('videos',fn,'77 shorts schemalagda 2/1 (sv 9, pl 43, de 25)')
