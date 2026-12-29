"""Stadsresornas melodier (ElevenLabs Music), 4:00 i åtta delar så att den knappt går om i en film på 5 min.
python3 gor-stad.py paris|tokyo|stockholm|varm|landet|staden [a]  → <stad>/<stad>-badd-<x>.mp3. Drar krediter.
Sedan: python3 savannen/slinga.py a ../<stad>/<stad>-badd <slag/min>  → <stad>-badd-a-lang.m4a"""
import json,os,sys,urllib.request
neg=['vocals','singing','humming','spoken word','chanting','drum kit','heavy drums','electronic','synth pads','cinematic','epic','sad','melancholy','minor key','hectic','sudden loud accents','big ending','sleigh bells']
bas=['gentle instrumental background music for a picture-book film for toddlers','G major','hopeful, positive and calm','sparse and soft, plenty of space between the phrases','even soft volume all the way']
G={'paris':(96,['slow gentle waltz in 3/4 time, 96 BPM','warm, sunny and a little dreamy, like a slow walk by the river','soft mellow accordion lead melody, played quietly','fingerpicked nylon-string guitar','a low clarinet answering now and then','soft round upright bass','very light brushes'],['fast musette','virtuoso runs','loud accordion']),
   'tokyo':(80,['80 BPM','major pentatonic melody','bright, light and quietly curious, like flower petals falling slowly','soft koto lead melody, plucked gently','a mellow bamboo flute answering in long notes now and then','soft wooden marimba accompaniment','soft round upright bass','very light wood block'],['taiko drums','gong','dramatic','tense']),
   'stockholm':(84,['84 BPM','gentle Nordic folk tune in a bright major key','a light summer morning by the water, lilting like a small boat rocking gently','warm fiddle lead melody, simple and singable, long soft bow strokes','fingerpicked steel-string acoustic guitar','a soft wooden flute answering now and then','soft round upright bass','very light hand percussion'],['fast fiddle runs','mournful','dance stomp']),
   # sorters platser (29/12): varm natur, landet, stad
   'varm':(88,['88 BPM','gentle bossa nova feel, soft and swaying','warm, sunny and green, like a slow ride past big leaves and still water','nylon-string guitar lead melody, fingerpicked, simple and singable','a soft wooden flute answering now and then','soft round upright bass','very light shaker and a soft hand drum'],['samba drums','brass','carnival','fast']),
   'landet':(76,['76 BPM','gentle pastoral folk tune','a calm green morning in the countryside, friendly and unhurried','steel-string acoustic guitar lead melody, fingerpicked, simple and singable','a warm cello answering in long notes now and then','soft felt piano chords','soft round upright bass'],['country twang','banjo','fast picking']),
   'staden':(84,['84 BPM','light and friendly, like a small stroll through a town with old houses','soft low clarinet lead melody, simple and singable','light pizzicato strings and a soft upright piano accompaniment','a small harp answering now and then','soft round upright bass','very light brushes'],['jazz solo','swing band','fast'])}
def del_(n,p,ng=()): return dict(section_name=n,duration_ms=30000,positive_local_styles=p,negative_local_styles=['vocals',*ng],lines=[])
S=[del_('Melody',['a simple new melody of short phrases that you can hum, starts at once','light accompaniment'],['long intro']),
   del_('Answer',['the melody continues a little lower and calmer, with a small variation','longer rests between the phrases'],['build-up']),
   del_('Melody again',['the first melody returns, just as soft','the answering instrument adds a few notes between the phrases'],['build-up']),
   del_('Second tune',['a second little tune that belongs with the first, carried by the answering instrument while the lead rests','even quieter'],['build-up','key change']),
   del_('Melody returns',['the first melody returns, just as soft','light accompaniment'],['build-up']),
   del_('Answer again',['the answer returns with a new small variation','longer rests between the phrases'],['build-up']),
   del_('Resting',['only the accompaniment walking along, with a few single notes of the melody now and then','calm and open'],['build-up','solo']),
   del_('Melody last',['the first melody returns, just as soft','keeps the same steady pulse until the very end, so that it can loop back to the start'],['ending chord','slowing down','fade out'])]
st=sys.argv[1]; x=sys.argv[2] if len(sys.argv)>2 else 'a'; bpm,stil,ng=G[st]
b=dict(model_id='music_v1',composition_plan=dict(positive_global_styles=bas+stil,negative_global_styles=neg+ng,sections=S))
r=urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192',json.dumps(b).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
try: s=urllib.request.urlopen(r,timeout=580)
except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:500]}')
m=os.path.join(os.path.dirname(os.path.abspath(__file__)),st); os.makedirs(m,exist_ok=True)
open(os.path.join(m,f'{st}-badd-{x}.mp3'),'wb').write(s.read()); print(st,x,bpm,'slag/min, song-id',s.headers.get('song-id'))
