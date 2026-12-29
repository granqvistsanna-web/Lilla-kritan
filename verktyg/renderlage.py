#!/usr/bin/env python3
"""Datorns renderingskö till fliken Renderas på feedbacksidan (renders.json på grenen `data`). Anropas av rendera-plats.sh.

  renderlage.py koar PID KOMMANDO...    startar PID    klar PID KOD    publicera    --test
  renderlage.py forst PID PLATS    slutar med kod 3 om ett annat levande jobb som kan ta platsen har väntat längre

Sidan är offentlig: bara sökvägen i repot och flaggorna läggs upp, aldrig hela kommandot."""
import fcntl, json, os, re, subprocess, sys, time

LAGE, SENAST = "/tmp/lk-renderlage.json", "/tmp/lk-renderlage-senast.json"
PAUS = "/tmp/lk-render-paus"   # finns filen startar inget nytt jobb ur kön: touch pausar, rm släpper på. Står "utom bondgården" i den går rang 0 igenom
# Turordning i kön, 0 går först, 1 är vanligt. Sanna 2026-12-26: "prio farm videos, last abc videos". Töm listan när det inte gäller längre.
# ABC väska gick sist (rang 2) till 2026-12-29, då Sanna gav den vanlig plats ("Ja, vanlig plats").
PRIO = ((r"avsnitt/(075|076|077|080|090|093|098|108|116)-|qa/bondgarden/|tittut/bondgarden/|mix/mix-9/", 0),
        (r"da2/stenar-till-frukten --fran ", 0))   # Dinoland 1:s korta bitar förbi pausen, Sanna 2026-12-26 kl. 17.15: "Ja, alla korta"


def beskriv(cmd):
    """Vad jobbet gäller: ur kommandot, annars ur skriptet det kör (sessionernas egna bygg.sh)."""
    def stig(s):   # scenmappen hellre än skriptet som renderar den
        alla = re.findall(r"(?:avsnitt/\d{3}|produktion/)[\w./-]*", s)
        return next((x for x in alla if not x.endswith("render.mjs")), alla[0] if alla else "")
    s = " ".join(cmd)
    if not stig(s):
        for a in cmd:
            if a.endswith(".sh") and os.path.isfile(a):
                s += "\n" + open(a, errors="ignore").read()
    m = stig(s)
    sprak = re.search(r"--(en|de)\b", s) or re.search(r"\bSPRAK=(en|de)\b", s)
    vad = next((v for r, v in ((r"satt-ihop|hel-video", "sätter ihop"), (r"feedback\.py", "förhandsvideo"), (r"--kontroll\b", "kontroll"),
                               (r"--fran\b", "kort bit"), (r"--snabb\b", "förhandsvisning")) if re.search(r, s)), "render")
    namn = m or next((os.path.basename(a) for a in cmd if re.search(r"\.(sh|mjs|py)$", a)), "okänt jobb")
    return {"text": namn + (f" --{sprak.group(1)}" if sprak else ""), "vad": vad}


def rang(s):
    return next((n for r, n in PRIO if re.search(r, s)), 1)


def lever(pid):
    try:
        os.kill(int(pid), 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


def stada(d, nu, lever=lever):
    """Döda jobb blir avbrutna, jobb som aldrig fick en plats försvinner, de 15 senaste klara från ett dygn sparas."""
    for p, j in d.items():
        if "slut" not in j and not lever(p):
            j.update(slut=nu, kod=137)
    klara = sorted((p for p, j in d.items() if "slut" in j), key=lambda p: -d[p]["slut"])
    behall = [p for p in klara if "start" in d[p] and nu - d[p]["slut"] < 86400][:15]
    return {p: j for p, j in d.items() if "slut" not in j or p in behall}


def andra(fn):
    with open(LAGE, "a+") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        try:
            d = json.load(f)
        except ValueError:
            d = {}
        fn(d)
        d = stada(d, int(time.time()))
        f.seek(0), f.truncate()
        json.dump(d, f, ensure_ascii=False)
    return d


def forst(d, plats):
    """Jobbet (pid) som väntat längst på platsen, lägst rang (PRIO) först. Ett jobb med LK_PLATSER=1 kan bara ta plats 1 och håller inte plats 2 tom."""
    vantar = [p for p, j in d.items() if "start" not in j and "slut" not in j and j.get("platser", 2) >= plats]
    return min(vantar, key=lambda p: (d[p].get("rang", 1), d[p]["koad"]), default=None)


def pausad(rang, fil=PAUS):
    """Stoppar pausen jobbet? Sanna 2026-12-26: "pause all", sedan "Ja, bondgården först"."""
    try:
        text = open(fil, encoding="utf-8").read()
    except FileNotFoundError:
        return False
    return rang != 0 or "utom bondgården" not in text


def publicera():
    from feedback import mutate
    with open(SENAST, "a+") as f:   # en i taget; den som väntat och inte har något nytt gör ingenting
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        forra, d = f.read(), andra(lambda d: None)
        ny = json.dumps(d, sort_keys=True)
        if ny == forra:
            return

        def skriv(r):
            r.clear()
            r.update(at=int(time.time()), jobb=[{k: v for k, v in j.items() if k not in ("platser", "rang")} for j in d.values()])
        mutate("renders", skriv, "renderingskön på datorn")
        f.seek(0), f.truncate()
        f.write(ny)


def test():
    assert beskriv(["node", "verktyg/render-delat.mjs", "avsnitt/081-lilla-morot-i-boken/scener/boken", "--snabb"]) == {
        "text": "avsnitt/081-lilla-morot-i-boken/scener/boken", "vad": "förhandsvisning"}
    assert beskriv(["node", "avsnitt/004-x/scener/render.mjs", "avsnitt/004-x/scener/bad"])["text"] == "avsnitt/004-x/scener/bad"
    assert beskriv(["bash", "avsnitt/077-x/film/satt-ihop.sh", "--de"]) == {"text": "avsnitt/077-x/film/satt-ihop.sh --de", "vad": "sätter ihop"}
    assert beskriv(["bash", "/private/tmp/hemligt/bygg9.sh"]) == {"text": "bygg9.sh", "vad": "render"}
    d = {"1": {"koad": 1}, "2": {"koad": 1, "start": 2}, "3": {"koad": 1}, "4": {"koad": 1, "start": 2, "slut": 5, "kod": 0}}
    assert stada(d, 100, lambda p: p == "3") == {"2": {"koad": 1, "start": 2, "slut": 100, "kod": 137}, "3": {"koad": 1},
                                                "4": {"koad": 1, "start": 2, "slut": 5, "kod": 0}}
    d = {"1": {"koad": 1, "start": 2}, "2": {"koad": 9}, "3": {"koad": 5}, "4": {"koad": 5}, "5": {"koad": 4, "platser": 1}}
    assert (forst(d, 1), forst(d, 2), forst({}, 1)) == ("5", "3", None)
    d = {"1": {"koad": 1, "rang": 2}, "2": {"koad": 5}, "3": {"koad": 9, "rang": 0}}
    assert (forst(d, 1), forst({"1": d["1"], "2": d["2"]}, 1), forst({"1": d["1"]}, 1)) == ("3", "2", "1")
    import tempfile
    with tempfile.NamedTemporaryFile("w", suffix=".txt", encoding="utf-8") as f:
        assert (pausad(0, f.name), pausad(1, f.name), pausad(1, f.name + "-saknas")) == (True, True, False)
        f.write("utom bondgården"), f.flush()
        assert (pausad(0, f.name), pausad(1, f.name), pausad(2, f.name)) == (False, True, True)
    assert (rang("bash avsnitt/077-x/fframes/film.sh"), rang("bash produktion/qa/bondgarden/bitar/080/rad1.sh"), rang("produktion/da2/x.sh")) == (0, 0, 1)
    assert (rang("produktion/da2/stenar-till-frukten x/ node produktion/three-rum/render.mjs produktion/da2/stenar-till-frukten --fran 8.0 --till 29.5"),
            rang("produktion/da2/stenar-till-frukten x/ node verktyg/render-delat.mjs produktion/da2/stenar-till-frukten")) == (0, 1)
    print("ok")


if __name__ == "__main__":
    vad, *a = sys.argv[1:]
    nu = int(time.time())
    if vad == "--test":
        test()
    elif vad == "publicera":
        publicera()
    elif vad == "forst":
        d = andra(lambda d: None)
        sys.exit(3 if pausad(d.get(a[0], {}).get("rang", 1)) or forst(d, int(a[1])) not in (a[0], None) else 0)
    else:
        if vad == "koar":
            platser = {"platser": int(os.environ["LK_PLATSER"])} if os.environ.get("LK_PLATSER") else {}
            b = beskriv(a[1:])
            andra(lambda d: d.update({a[0]: {**b, "koad": nu, "rang": rang(" ".join([b["text"], os.getcwd() + "/", *a[1:]])), **platser}}))
        elif vad == "startar":
            andra(lambda d: d.get(a[0], {}).update(start=nu))
        elif vad == "klar":
            andra(lambda d: d.get(a[0], {}).update(slut=nu, kod=int(a[1])))
        # uppladdningen i en egen process utan kopplad utskrift: renderingen väntar aldrig på den
        subprocess.Popen([sys.executable, os.path.abspath(__file__), "publicera"], start_new_session=True,
                         stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
