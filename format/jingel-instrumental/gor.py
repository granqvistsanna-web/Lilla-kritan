# Instrumental introjingel för tyska och polska (Sanna 2026-12-22: "also just instrumental for polski and german"), ElevenLabs Music.
# Kör: python3 gor.py  (ELEVENLABS_API_KEY i miljön). Skriver jingel-instr-<a|b|c>.mp3, planerna i planer.json och song-id i song-id.json.
import json, os, urllib.request, pathlib
HAR = pathlib.Path(__file__).parent
NEJ = ["vocals", "singing", "humming", "spoken word", "heavy drums", "synth pads", "electronic", "hectic", "dark", "distorted guitar", "slow intro", "ambient"]
# 98 slag/min: ett slag 0,612 s. Del 1 är 6 slag (3,67 s): melodin börjar på första slaget (1,39 s i introt), ta-da på slag 7 (5,06 s i introt)
def plan(stil, krok, tada):
    return {"positive_global_styles": ["instrumental toddler TV show intro jingle", "98 BPM", "bright and cheerful", "warm and friendly", "simple hummable melody"] + stil,
            "negative_global_styles": NEJ,
            "sections": [
                {"section_name": "Hook", "duration_ms": 3670, "lines": [],
                 "positive_local_styles": ["the melody starts on the very first beat", "one clear melody note per beat"] + krok + ["climbs upward into the ending"],
                 "negative_local_styles": ["quiet start", "slow build", "vocals"]},
                {"section_name": "Ta-da ending", "duration_ms": 3000, "lines": [],
                 "positive_local_styles": ["big happy ta-da hit with the whole band on the very first beat"] + tada,
                 "negative_local_styles": ["vocals", "new melody", "fade into new section"]}]}
PLANER = {
    "a": plan(["C major", "ukulele", "glockenspiel lead melody", "hand claps", "soft upright bass"],
              ["glockenspiel plays a playful call and answer tune", "ukulele strum and hand claps"], ["glockenspiel flourish", "one last ukulele chord that rings out"]),
    "b": plan(["G major", "whistled lead melody", "ukulele", "hand claps", "shaker", "bouncy upright bass"],
              ["a catchy whistled tune", "bouncy ukulele, claps on beats two and four"], ["short whistled flourish", "one last bright ukulele chord that rings out"]),
    "c": plan(["F major", "toy piano lead melody", "marimba", "pizzicato strings", "ukulele", "tambourine"],
              ["skipping toy piano tune", "marimba and pizzicato bass bounce along"], ["toy piano and marimba sparkle", "one final warm chord that rings out"]),
}
json.dump(PLANER, open(HAR / "planer.json", "w"), indent=1, ensure_ascii=False)
idfil = HAR / "song-id.json"; ID = json.loads(idfil.read_text()) if idfil.exists() else {}
for namn, p in PLANER.items():
    ut = HAR / f"jingel-instr-{namn}.mp3"
    if ut.exists(): continue
    req = urllib.request.Request("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192", method="POST",
        data=json.dumps({"model_id": "music_v1", "composition_plan": p}).encode(),
        headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            ut.write_bytes(r.read()); ID[namn] = r.headers.get("song-id"); print(namn, r.status, ID[namn])
    except urllib.error.HTTPError as e:
        print(namn, e.code, e.read()[:400])
idfil.write_text(json.dumps(ID, indent=1))
