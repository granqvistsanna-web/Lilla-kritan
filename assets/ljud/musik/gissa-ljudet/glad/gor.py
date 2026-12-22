"""Glad, neutral bädd till Gissa-mixarna (ElevenLabs Music). python3 gor.py <a|b> <utfil.mp3>  Drar krediter.
a: 80 BPM (3 s per takt), plockigt och mjukt. b: 96 BPM (2,5 s per takt), lite ljusare. 10 delar à 8 takter, egna ackord per del."""
import json, os, re, sys, urllib.error, urllib.request
SORT = {
    'a': (24000, ['80 BPM, 4/4, relaxed light bounce', 'soft ukulele, pizzicato strings and warm marimba', 'light upright bass'], ['pizzicato', 'marimba', 'ukulele']),
    'b': (20000, ['96 BPM, 4/4, easy strolling groove', 'soft felt piano and fingerpicked acoustic guitar', 'light upright bass, very soft brushes and finger snaps'], ['piano', 'guitar', 'piano and guitar']),
}
GEMENSAMT = ['happy, friendly, lightly curious background music under a guessing game for small children', 'pleasant and neutral, stays in the background, no dominant melody', 'short playful phrases with small variations, every section slightly different',
    'C major', 'warm acoustic tone, soft highs', 'even volume, always gently moving, never silent', 'instrumental']
INTE = ['vocals', 'humming', 'choir', 'spoken word', 'whistling', 'glockenspiel', 'music box', 'brass', 'sound effects', 'animal sounds', 'claps', 'synth', 'loud drums', 'hectic', 'busy', 'circus', 'lullaby', 'sleepy', 'minor key', 'sad', 'suspense', 'epic', 'build-up', 'silence', 'full stop', 'big ending', 'fade out', 'the same four bars looping']
DELAR = [('Opening', 'C, F, C, G, C, F, G, C', 0, 'starts at once'), ('Answer', 'C, Am, F, G, C, Am, F, G', 1, 'phrases answer each other'), ('Stroll', 'F, C, F, G, F, C, Dm, G', 2, 'a new little motif'),
    ('Light', 'C, Em, F, C, F, C, G, G', 0, 'fewer instruments'), ('Curious', 'F, G, Em, Am, F, G, C, C', 1, 'tiptoeing phrases'), ('Sunny', 'C, G, F, C, C, G, F, G', 2, 'a new warm motif'),
    ('Playful', 'G, C, G, C, F, C, G, C', 0, 'question and answer'), ('Airy', 'Am, F, C, G, Am, F, C, G', 1, 'fewer instruments'), ('Stroll again', 'F, C, F, G, F, C, G, C', 2, 'the stroll motif with a new ending'),
    ('Leading back', 'C, F, C, G, F, C, G, G', 0, 'like the opening, keeps the pulse to the last bar so it can loop')]
if __name__ == '__main__':
    ms, stil, led = SORT[sys.argv[1]]
    plan = {'chunks': [dict(text=f'[{n}]\n{{instrumental}}', duration_ms=ms, positive_styles=GEMENSAMT + stil + [f'{led[l]} leads', f'chords {c}', x], negative_styles=INTE, context_adherence='low') for n, c, l, x in DELAR]}
    nyckel = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
    r = urllib.request.Request('https://api.elevenlabs.io/v1/music?output_format=mp3_48000_320', json.dumps(dict(model_id='music_v2_5', composition_plan=plan)).encode(), {'xi-api-key': nyckel, 'Content-Type': 'application/json'})
    try: s = urllib.request.urlopen(r, timeout=590)
    except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:800]}')
    open(sys.argv[2], 'wb').write(s.read()); print(sys.argv[2], 'song-id', s.headers.get('song-id'))
