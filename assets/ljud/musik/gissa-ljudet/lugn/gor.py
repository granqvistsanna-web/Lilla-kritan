"""Den lugnare, längre bädden till Gissa-mixarna (ElevenLabs Music). python3 gor.py <utfil.mp3>  Drar krediter.
64 BPM = 3,75 s per takt, varje del är 8 takter = 30 s, 16 delar = 8 min i en enda tagning."""
import json, os, re, sys, urllib.error, urllib.request
GEMENSAMT = ['calm cosy instrumental background music for small children, through-composed so every section has its own melody', 'slow 64 BPM, 4/4', 'mostly quarter notes and half notes', 'C major',
    'warm, gentle and content', 'soft felt piano with sustain pedal, notes ring into each other, never silent', 'nylon-string guitar, gently fingerpicked', 'natural warm acoustic tone', 'even quiet volume', 'instrumental']
INTE = ['vocals', 'humming', 'choir', 'spoken word', 'bells', 'glockenspiel', 'music box', 'brass', 'high flute', 'sound effects', 'drums', 'percussion', 'shaker', 'claps', 'synth', 'sixteenth notes', 'fast arpeggios', 'busy strumming',
    'double time', 'minor key', 'melancholy', 'heavy sub bass', 'drone', 'build-up', 'silence', 'full stop', 'the same four bars looping', 'big ending', 'fade out']
DELAR = [   # egna ackord och egen melodi per del, annars upprepas fyra takter hela vägen (tagning 1 och 2, 2026-12-22)
    ('Theme A', ['piano melody that starts low and climbs', 'chords C, F, C, G, C, F, G, C']),
    ('Theme A varied', ['theme A an octave higher with a new ending', 'chords C, F, Am, G, F, C, G, C', 'guitar joins']),
    ('Melody B', ['guitar leads a falling melody', 'chords F, C, F, G, F, C, Dm, G', 'soft piano chords']),
    ('Melody B on piano', ['piano leads with a different rhythm', 'chords F, G, Em, Am, F, G, C, C', 'soft upright bass']),
    ('Interlude', ['slow broken piano chords, no melody', 'chords C, Am, F, G, C, Am, F, G']),
    ('Melody C', ['low warm clarinet leads a long lyrical melody', 'chords Am, F, C, G, F, C, G, C', 'guitar underneath']),
    ('Melody C varied', ['clarinet and piano answer each other', 'chords F, C, G, Am, F, C, G, C']),
    ('Theme A on guitar', ['guitar alone plays theme A', 'chords C, F, C, G, C, F, G, C']),
    ('Melody D', ['new rocking piano melody in the middle register', 'chords G, C, G, C, F, C, G, C', 'soft upright bass']),
    ('Melody D varied', ['guitar plays melody D, piano adds long high notes', 'chords G, Am, F, C, F, C, G, G']),
    ('Interlude two', ['guitar fingerpicking alone, no melody', 'chords F, C, G, C, F, C, G, C']),
    ('Melody E', ['tender piano melody with long notes', 'chords C, Em, F, C, F, C, G, C']),
    ('Melody E varied', ['clarinet takes melody E softly', 'chords F, G, C, Am, F, G, C, C', 'piano underneath']),
    ('Melody B returns', ['guitar and piano together', 'chords F, C, F, G, F, C, G, C']),
    ('Theme A returns', ['piano with guitar, as warm as the beginning', 'chords C, F, C, G, C, F, G, C']),
    ('Leading back', ['slow broken piano chords that lead back to the beginning, steady pulse to the last bar', 'chords F, C, F, C, F, C, G, G']),
]
if __name__ == '__main__':
    plan = {'chunks': [dict(text=f'[{n}]\n{{instrumental}}', duration_ms=30000, positive_styles=GEMENSAMT + p, negative_styles=INTE, context_adherence='low') for n, p in DELAR]}
    nyckel = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
    r = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_48000_320', json.dumps(dict(model_id='music_v2_5', composition_plan=plan)).encode(),
                               {'xi-api-key': nyckel, 'Content-Type': 'application/json'})
    try: s = urllib.request.urlopen(r, timeout=590)
    except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:800]}')
    open(sys.argv[1], 'wb').write(s.read()); print(sys.argv[1], 'song-id', s.headers.get('song-id'))
