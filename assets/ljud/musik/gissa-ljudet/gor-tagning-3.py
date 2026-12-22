"""Bädden till Gissa ljudet: djur och fordon (ElevenLabs Music). python3 gor.py <utfil.mp3>  Drar krediter.
75 BPM = 3,2 s per takt, varje del är 8 takter = 25,6 s."""
import json, os, re, sys, urllib.error, urllib.request
GEMENSAMT = ['cosy instrumental background music for a listening game for toddlers', 'slow 75 BPM, steady tempo, 4/4', 'unhurried quarter notes and half notes, at most a few gentle eighth notes', 'C major, only simple major chords C, F and G, always resolving home to C',
    'sunny, warm, friendly and quietly curious', 'soft felt piano melody around and above middle C', 'nylon-string guitar plucking one soft note or chord per beat', 'light quiet upright bass',
    'natural warm acoustic tone, clear midrange, soft highs', 'very sparse and airy, long rests between short phrases', 'even soft volume from start to end', 'instrumental']
INTE = ['vocals', 'singing', 'humming', 'choir', 'spoken word', 'whistling', 'bells', 'glockenspiel', 'music box', 'chimes', 'brass', 'horn', 'high flute',
    'animal sounds', 'sound effects', 'drum kit', 'drum fills', 'claps', 'synth', 'bright shrill highs', 'lullaby', 'sixteenth notes', 'fast arpeggios', 'busy strumming', 'double time', 'minor key', 'melancholy', 'muffled lo-fi', 'heavy sub bass', 'drone', 'sad', 'epic', 'build-up', 'break', 'stop', 'big ending', 'fade out']
DELAR = [
    ('Theme', ['a simple hummable piano melody in short phrases, starts at once', 'soft guitar accompaniment']),
    ('Theme with bass', ['the same melody with a small variation', 'light upright bass joins softly']),
    ('Guitar answers', ['the nylon guitar carries a short melody', 'piano only plays soft low chords']),
    ('Clarinet', ['a little warm low-register clarinet, soft and short phrases', 'guitar and bass underneath']),
    ('Theme again', ['the piano melody returns, just as soft', 'very light brushed shaker']),
    ('Curious', ['playful tiptoeing piano phrases with rests', 'soft plucked upright bass']),
    ('Guitar and piano', ['guitar and piano take turns with short phrases', 'very light brushed shaker']),
    ('Open', ['only soft guitar and bass with a few piano notes', 'extra space']),
    ('Clarinet answers', ['low warm clarinet and piano answer each other softly']),
    ('Guitar theme', ['the first melody played on nylon guitar', 'soft low piano chords and bass']),
    ('Theme returns', ['the first piano melody with soft guitar as in the beginning', 'keeps the steady pulse to the very last bar so it can loop to the start']),
]
if __name__ == '__main__':
    plan = {'chunks': [dict(text=f'[{n}]\n{{instrumental}}', duration_ms=25600, positive_styles=GEMENSAMT + p, negative_styles=INTE, context_adherence='high') for n, p in DELAR]}
    nyckel = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
    r = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_48000_320', json.dumps(dict(model_id='music_v2_5', composition_plan=plan)).encode(),
                               {'xi-api-key': nyckel, 'Content-Type': 'application/json'})
    try: s = urllib.request.urlopen(r, timeout=590)
    except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:800]}')
    open(sys.argv[1], 'wb').write(s.read()); print('song-id', s.headers.get('song-id'))
