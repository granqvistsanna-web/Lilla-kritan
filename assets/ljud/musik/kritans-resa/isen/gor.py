"""Isens melodi till avsnitt 106 (ElevenLabs Music). python3 gor.py a|b  → isen-badd-<x>.mp3. Drar krediter."""
import json,os,sys,urllib.request
neg=['vocals','singing','humming','spoken word','chanting','drum kit','heavy drums','electronic','synth pads','cinematic','sleigh bells','christmas','epic','sad','hectic','sudden loud accents','big ending']
G={'a':['gentle instrumental background music for a picture-book film for toddlers','80 BPM','G major','warm, cosy and quietly curious, like looking out at soft snow','soft mellow vibraphone lead melody','fingerpicked nylon-string guitar','soft round upright bass','very light brushes','sparse and soft, plenty of space between the phrases','even soft volume all the way'],
   'b':['gentle instrumental background music for a picture-book film for toddlers','84 BPM','G major','warm, friendly and rolling softly along','soft low clarinet lead melody','small harp plucking a simple accompaniment','light pizzicato strings answering now and then','soft round upright bass','sparse and soft, plenty of space between the phrases','even soft volume all the way']}
def del_(n,ms,p,ng=()): return dict(section_name=n,duration_ms=ms,positive_local_styles=p,negative_local_styles=['vocals',*ng],lines=[])
S=[del_('Melody',30000,['a simple new melody of short phrases that you can hum, starts at once','light accompaniment'],['long intro']),
   del_('Answer',30000,['the melody continues a little lower and calmer, with a small variation','longer rests between the phrases'],['build-up']),
   del_('Melody again',30000,['the first melody returns, just as soft','keeps the same steady pulse until the very end, so that it can loop back to the start'],['ending chord','slowing down','fade out'])]
x=sys.argv[1]; b=dict(model_id='music_v1',composition_plan=dict(positive_global_styles=G[x],negative_global_styles=neg,sections=S))
r=urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192',json.dumps(b).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
try: s=urllib.request.urlopen(r,timeout=280)
except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:500]}')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),f'isen-badd-{x}.mp3'),'wb').write(s.read()); print(x,'song-id',s.headers.get('song-id'))
