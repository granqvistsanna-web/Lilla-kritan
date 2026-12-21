# Gör vaggvisans tagningar med ElevenLabs Music. python3 plan.py A|B
import json, os, sys, urllib.request
V = sys.argv[1]
VERS1 = ["Solen går sakta ner,", "stjärnorna blir fler och fler.", "Månen lyser på vårt hus,", "nu släcker vi lampans ljus."]
VERS2 = ["Lammet lägger sig på ängen,", "kaninen kryper ner i sängen.", "Nallen ligger mjuk och varm,", "tätt intill i kaninens arm."]
VERS3 = ["En, två, tre små stjärnor till,", "alla djuren ligger still."]
REFR = ["Blunda, blunda, lilla vän,", "god natt, vi ses i morgon igen.", "Blunda, blunda, lilla vän,", "god natt, god natt, vi ses igen."]
STIL = {
 "A": ["children's lullaby", "gentle 3/4 waltz", "76 BPM", "F major", "warm and cozy bedtime", "music box", "soft nylon-string guitar", "warm cello", "soft felt piano", "warm gentle female vocal singing in Swedish", "clear simple words"],
 "B": ["children's lullaby", "slow gentle 4/4", "68 BPM", "C major", "warm and cozy bedtime", "celesta", "soft felt piano", "fingerpicked acoustic guitar", "light strings", "warm gentle female vocal singing in Swedish", "clear simple words"],
}[V]
NEG = ["drums", "electronic", "synth bass", "dark", "sad", "minor key", "male vocal", "whispering", "spoken word", "hectic", "humming instead of words"]
def sek(namn, ms, lines=[], pos=[], neg=[]):
    return {"section_name": namn, "duration_ms": ms, "lines": lines, "positive_local_styles": pos, "negative_local_styles": neg}
sang = ["clear calm vocal, one line per phrase"]
instr = ["instrumental only"]
plan = {"positive_global_styles": STIL, "negative_global_styles": NEG, "sections": [
  sek("Intro", 8000, [], instr + ["soft opening on the first beat", "music box plays the chorus melody"], ["vocals"]),
  sek("Verse 1", 18000, VERS1, sang + ["sparse and soft"]),
  sek("Chorus 1", 18000, REFR, sang + ["warm and tender, the melody lifts a little on blunda"]),
  sek("Verse 2", 18000, VERS2, sang + ["sparse and soft"]),
  sek("Chorus 2", 18000, REFR, sang + ["warm and tender, soft harmony"]),
  sek("Instrumental Break", 20000, [], instr + ["gentle swaying dance with a soft steady bass on every beat", "music box and cello melody"], ["vocals"]),
  sek("Verse 3", 10000, VERS3, sang + ["very soft, almost a lullaby hush, still clear words"]),
  sek("Chorus 3", 18000, REFR, sang + ["warm and tender, slowing slightly at the end"]),
  sek("Outro", 12000, [], instr + ["music box plays the melody one last time and rings out softly", "ends on a long gentle chord"], ["vocals", "abrupt ending"]),
]}
for l in open(os.path.expanduser("~/.zshrc")):
    if l.startswith("export ELEVENLABS_API_KEY="): key = l.split("=",1)[1].strip().strip('"\'')
req = urllib.request.Request("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192",
    data=json.dumps({"model_id": "music_v1", "composition_plan": plan}).encode(),
    headers={"xi-api-key": key, "Content-Type": "application/json"})
with urllib.request.urlopen(req, timeout=600) as r:
    open(f"tagning-{V.lower()}.mp3", "wb").write(r.read())
    print(V, r.headers.get("song-id"))
json.dump(plan, open(f"plan-{V.lower()}.json", "w"), ensure_ascii=False, indent=1)
