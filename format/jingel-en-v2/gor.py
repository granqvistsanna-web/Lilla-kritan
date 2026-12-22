# Nya engelska introjingeln (Sanna 2026-12-22: "create new sound for the eng intro"): tre tagningar med ElevenLabs Music.
# Kör: python3 gor.py  (ELEVENLABS_API_KEY i miljön). Skriver jingel-en-v2-<a|b|c>.mp3 och planerna i planer.json.
import json, os, urllib.request, pathlib
HAR = pathlib.Path(__file__).parent
NEJ = ["heavy drums", "synth pads", "electronic", "hectic", "dark", "distorted guitar", "male vocal", "spoken word", "autotune"]
RADER = ["Wiggle, scribble, one, two, three,", "Tiny Crayon TV! Come and see!"]
def plan(stil, sang, svans):
    return {"positive_global_styles": ["toddler TV show intro jingle", "98 BPM", "bright and cheerful", "warm and friendly", "catchy singable melody"] + stil,
            "negative_global_styles": NEJ,
            "sections": [
                {"section_name": "Sung jingle", "duration_ms": 5000, "lines": RADER,
                 "positive_local_styles": ["two beat instrumental pickup, then the vocal", "clear happy vocal, every word easy to hear", "the melody lands on the last word"] + sang,
                 "negative_local_styles": ["long intro", "humming", "repeated lines"]},
                {"section_name": "Instrumental tail", "duration_ms": 4000, "lines": [],
                 "positive_local_styles": ["instrumental only"] + svans, "negative_local_styles": ["vocals", "fade into new section"]}]}
PLANER = {
    "a": plan(["C major", "ukulele", "glockenspiel", "hand claps", "soft upright bass", "warm female vocal singing in American English"],
              ["ukulele strum and hand claps"], ["glockenspiel answers the melody", "one last ukulele chord that rings out"]),
    "b": plan(["G major", "toy piano", "marimba", "pizzicato strings", "shaker", "group of young children singing together in American English"],
              ["toy piano and marimba", "children sing in unison"], ["marimba repeats the tune once", "pizzicato ta-da ending"]),
    "c": plan(["F major", "melodica", "banjo", "brushes", "upright bass", "bright young female vocal singing in American English, playful"],
              ["bouncy banjo and brushes", "the melody climbs step by step on one, two, three"], ["melodica plays the tune once", "banjo ta-da and a last chord that rings out"]),
}
json.dump(PLANER, open(HAR / "planer.json", "w"), indent=1, ensure_ascii=False)
for namn, p in PLANER.items():
    ut = HAR / f"jingel-en-v2-{namn}.mp3"
    if ut.exists(): continue
    req = urllib.request.Request("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192", method="POST",
        data=json.dumps({"model_id": "music_v1", "composition_plan": p}).encode(),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            ut.write_bytes(r.read()); print(namn, r.status, r.headers.get("song-id"))
    except urllib.error.HTTPError as e:
        print(namn, e.code, e.read()[:400])
