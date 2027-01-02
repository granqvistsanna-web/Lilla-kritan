"""Skriver uppladdning-2027-01-02-shorts.md ur ordning.json, resultat.json, serve/*.json och undertext-resultat.json."""
import json, os
H=os.path.dirname(os.path.abspath(__file__)); R=json.load(open(H+'/resultat.json'))
u=H+'/undertext-resultat.json'; U=json.load(open(u)) if os.path.exists(u) else {}
U.update({k:'Tyska undertexter har publicerats' for k in ('0601-de','0221-de','0261-de')})
N={'sv':'Lilla Kritan (svenska)','pl':'Mała Kredka (polska)','de':'Kleine Kreide (tyska)'}
T=['# Uppladdning 2 januari 2027: 77 shorts','',
'Sanna: *"Upload the shorts"* (efter sorteringen i `sortering-2027-01-02.md`). Uppladdade och schemalagda i Studio via Claude in Chrome, med paketen i `uppladdning-2027-01-02-shorts/` (`gor.py` bygger dem, `lk.js` och `undertext-kort.js` körs i Studio).','',
'- **Datumen är Claudes förslag:** en short om dagen per kanal på lediga dagar, alltid efter att avsnittet gått ut på samma kanal. De går att ändra i Studio.',
'- **Länken till hela avsnittet** saknades i 27 av texterna (24 polska, alla utom 021, 024 och 026–028, och de tre svenska till 098) och lades till i beskrivningen vid uppladdningen. `texter.md` är inte ändrade.',
'- **Prenumerera-raden** är med i alla beskrivningar. Gjort för barn: ja. De svenska ligger i spellistan Korta klipp – Lilla Kritan, de polska och tyska har ingen spellista för shorts.',
'- **19, 21 och 23 januari kl. 17** är fortfarande lediga på Lilla Kritan, för Gissa teckningen (kudde, pyjamas, säng).',
'- **Läst tillbaka i Studio:** alla 77 har rätt titel, rätt dag och står som schemalagda. Undertexterna kvitterades av Studio för alla 77, och fyra öppnades och jämfördes med filen (098-3 sv, 021-1 pl, 059-2 pl, 029-4 de).',
'- **Inte uppladdade:** 21 shorts som väntar på något, se sorteringen.','']
for l in ('sv','pl','de'):
    K=[k for k in R if k.endswith(l)]; T+=[f'## {N[l]}: {len(K)}','','| Datum | Short | Länk | Undertext |','|---|---|---|---|']
    for k in K:
        j=json.load(open(f'{H}/serve/{k}.json')); T.append(f"| {j['date']} {j['time']} | {k[:3]}-{k[3]} {j['title'].split(' | ')[0]} | https://youtube.com/shorts/{R[k]} | {'ja' if 'publicerats' in U.get(k,'') else 'NEJ'} |")
    T.append('')
open(H+'.md','w').write('\n'.join(T)); print(sum('publicerats' in v for v in U.values()),'med undertext av',len(R))
