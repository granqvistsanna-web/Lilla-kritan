#!/usr/bin/env python3
"""Feedbacksidan (feedback/index.html) från terminalen. Data: feedback.json och videos.json på grenen `data`,
media: releasen `forhandsvisningar-4` (`forhandsvisningar` blev full 2026-12-13, `forhandsvisningar-2` 2026-12-24 och `forhandsvisningar-3` 2026-12-29: högst 1 000 filer per release). Kräver gh (inloggad) och ffmpeg.

  python3 verktyg/feedback.py lista [EP]            öppen feedback (alla, eller ett avsnitt)
  python3 verktyg/feedback.py fixad ID [ID ...]     bocka av efter en fix
  python3 verktyg/feedback.py kod ID [ID ...]       rättat i koden men inte renderat än (står kvar som öppen, under "Rättat, väntar på rendering")
  python3 verktyg/feedback.py lokal < inklistrat.txt   lägg upp det sidan sparat i webbläsaren (```lk-lokal-blocket)
  python3 verktyg/feedback.py video EP FIL [--namn N] [--status granska] [--not "ny backe"]
                                                     gör förhandsvideo (640 px), ladda upp, uppdatera videos.json
  python3 verktyg/feedback.py status STATUS EP [EP ...]   sätt status (plan/pagar/granska/klar/schemalagd/live/arkiv) på videodokument
  python3 verktyg/feedback.py bilder EP FIL [FIL ...] [--etikett "0:29" ...] [--namn N] [--rader]
                                                     stillbilder i stället för film (bakgrunder, luckor)
  python3 verktyg/feedback.py manus EP [--torr]      engelskt (055-en) eller tyskt (066-de, de/rost.txt) manus bredvid det svenska, eller ABC-b3-en (abc-en-fast + abc-b-recept-3/en/rost.txt)
"""
import time, glob
import argparse, base64, datetime, json, os, re, subprocess, sys, tempfile

REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = "granqvistsanna-web/Lilla-kritan"
RELEASE = "forhandsvisningar-4"
REL = f"https://github.com/{REPO}/releases/download/{RELEASE}/"


def gh(*args, data=None):
    r = subprocess.run(["gh", "api", *args], input=data, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(r.stderr.strip() or r.stdout.strip())
    return json.loads(r.stdout) if r.stdout.strip() else None


def read(name):
    j = gh(f"repos/{REPO}/contents/{name}.json?ref=data")
    return j["sha"], json.loads(base64.b64decode(j["content"]))


def mutate(name, fn, msg):
    for _ in range(4):
        sha, d = read(name)
        fn(d)
        body = json.dumps({"message": msg, "branch": "data", "sha": sha,
                           "content": base64.b64encode((json.dumps(d, ensure_ascii=False, indent=1) + "\n").encode()).decode()})
        r = subprocess.run(["gh", "api", "-X", "PUT", f"repos/{REPO}/contents/{name}.json", "--input", "-"],
                           input=body, capture_output=True, text=True)
        if not r.returncode:
            return d
        if "409" not in r.stderr and "does not match" not in r.stderr:
            raise SystemExit(r.stderr.strip())
    raise SystemExit("krockade fyra gånger, försök igen")


def upload(src, name):
    """Upload src to the release as `name` (gh names the asset after the file, so copy it to that name first)."""
    dst = os.path.join(tempfile.mkdtemp(), name)
    subprocess.run(["cp", "-L", src, dst], check=True)
    subprocess.run(["gh", "release", "upload", RELEASE, dst, "--clobber", "-R", REPO], check=True, capture_output=True)
    return REL + name


def now(note):
    return datetime.datetime.now().strftime("%Y-%m-%d %H:%M") + (f" ({note})" if note else "")


def slug(ep):
    return re.sub(r"[^A-Za-z0-9-]", "-", ep)


def cmd_lista(a):
    _, fb = read("feedback")
    open_ = sorted(((i, d) for i, d in fb.items() if not d.get("fixed") and (a.ep is None or d["ep"] == a.ep)
                    and not (d.get("tags") and all(t == "bra" for t in d["tags"]))),
                   key=lambda x: (x[1]["ep"], x[1].get("sec", -1), x[1].get("at", 0)))
    for i, d in open_:
        tags = f" [{', '.join(d['tags'])}]" if d.get("tags") else ""
        print(f"{d['ep']:<8} {d.get('time') or 'hela':>6}  {i}{tags} {d.get('note', '')}")
    print(f"{len(open_)} öppna", file=sys.stderr)


def cmd_lokal(a):
    """The page, without a key, puts its browser-only changes in a ```lk-lokal block when copying. Store them unchanged,
    so the page finds them identical on GitHub and drops its own copy; a newer tick on GitHub wins, as on the page."""
    blocks = re.findall(r"```lk-lokal\s*\n(.*?)\n```", sys.stdin.read(), re.S)
    if not blocks:
        raise SystemExit("hittade inget ```lk-lokal-block")
    for name in ("feedback", "videos"):
        diff = {}
        for b in blocks:
            diff.update(json.loads(b).get(name, {}))
        if not diff:
            continue
        def fn(d, diff=diff, name=name):
            for k, m in diff.items():
                r = d.get(k)
                if m is None:
                    d.pop(k, None)
                elif name == "videos" and r:   # same rule as pickVideo on the page: only status, only for the render on GitHub
                    if "manusOk" in m and r.get("manusAt") == m.get("manusAt"):   # manusgodkännandet har ingen rendering
                        r["manusOk"] = m["manusOk"]
                        if m["manusOk"] is None:
                            r.pop("manusOk")
                    if r.get("rendered") == m.get("rendered") and not (r.get("status") in ("live", "schemalagd") and m.get("status") in ("klar", "granska")):
                        r.update(status=m.get("status"), approved=m.get("approved"))
                elif not (name == "feedback" and r and (r.get("fixed") and (r.get("fixedAt") or 1) > (m.get("fixedAt") or 0)
                                                        or "i-koden" in (r.get("tags") or []) and not m.get("fixed"))):
                    d[k] = m
        mutate(name, fn, f"{name}: {len(diff)} från webbläsaren")
        print(f"{name}: {len(diff)} upplagda")


def cmd_fixad(a):
    def fn(d):
        for i in a.id:
            if i not in d:
                raise SystemExit(f"finns inte: {i}")
            d[i]["fixed"] = True
            d[i]["fixedAt"] = int(datetime.datetime.now().timestamp() * 1000)   # the page lets the newest tick win
    mutate("feedback", fn, f"feedback fixad: {', '.join(a.id)}")
    print("fixad:", *a.id)


def cmd_kod(a):
    def fn(d):
        for i in a.id:
            if i not in d:
                raise SystemExit(f"finns inte: {i}")
            d[i]["tags"] = [*(t for t in d[i].get("tags") or [] if t != "i-koden"), "i-koden"]
    mutate("feedback", fn, f"feedback rättad i koden: {', '.join(a.id)}")
    print("i koden:", *a.id)


def cmd_status(a):
    def fn(d):
        for e in a.ep:
            if e not in d:
                raise SystemExit(f"finns inte: {e}")
            d[e]["status"] = a.status
            if a.publicering:
                d[e]["publish"] = a.publicering
            if a.youtube:
                d[e]["youtube"] = a.youtube
            if a.status == "klar":
                d[e].setdefault("approved", int(time.time() * 1000))  # Att publicera sorterar på godkänt-tiden
    mutate("videos", fn, f"videos status {a.status}: {', '.join(a.ep)}")
    print(a.status + ":", *a.ep)


def rost(path, tag):
    """rost.txt → {namn: text}; tag=False tar bort [taggen], True behåller den."""
    out = {}
    for l in open(path, encoding="utf-8") if os.path.exists(path) else []:
        m = re.match(r"^(\S+)\s+(.*)$", l.strip()) if l.strip() and not l.lstrip().startswith("#") else None
        if m:
            out[m[1]] = m[2] if tag else re.sub(r"^\[[^\]]*\]\s*", "", m[2])
    return out


def manus_abc(nr):
    """ABC-b3 → de delade raderna (abc-en-fast) + bokstavens en/rost.txt, i TAL:s ordning, svenskan ur scenens TAL."""
    alf = os.path.join(REPO_DIR, "produktion", "youtube", "alfabet")
    mapp = os.path.join(alf, f"abc-{nr[4].lower()}-recept-{nr[5:]}")
    en = {**rost(os.path.join(alf, "abc-en-fast", "rost.txt"), True), **rost(os.path.join(mapp, "en", "rost.txt"), True)}
    if not os.path.exists(os.path.join(mapp, "en", "rost.txt")):
        raise SystemExit(f"{mapp}/en/rost.txt saknas")
    html = open(os.path.join(mapp, "index.html"), encoding="utf-8").read()
    tal = re.search(r"const TAL = \{(.*?)\n\};", html, re.S)
    sv = dict(re.findall(r"'([a-z0-9-]+)':\s*'([^']*)'", tal[1]))
    ordning = list(sv)   # TAL står i berättelsens ordning (senare tillägg sist)
    pos = lambda n: ordning.index(n) if n in ordning else len(ordning)
    return [[n, sv.get(n, ""), en[n]] for n in sorted(en, key=pos)]


def cmd_manus(a):
    sprak = a.ep[-2:] if a.ep.endswith(("-de", "-pl")) else "en"   # 066-de: de/rost.txt bredvid svenskan
    nr = a.ep.removesuffix("-" + sprak)
    if nr.startswith("ABC-"):
        manus = manus_abc(nr)
        return spara_manus(a, nr, manus)
    dirs = [d for d in glob.glob(os.path.join(REPO_DIR, "avsnitt", nr + "-*")) if os.path.isdir(d)]
    if not dirs:
        raise SystemExit(f"hittar ingen avsnitt/{nr}-*/")
    en = rost(os.path.join(dirs[0], sprak, "rost.txt"), True)
    if not en:
        raise SystemExit(f"{sprak}/rost.txt saknas eller är tom")
    sv = rost(os.path.join(dirs[0], "rost.txt"), False)
    manus = [[n, sv.get(n, ""), t] for n, t in en.items()]
    spara_manus(a, nr, manus)


def spara_manus(a, nr, manus):
    def fn(d):
        v = d.get(a.ep)
        if v is None:
            sprak = " (tyska)" if a.ep.endswith("-de") else " (engelska)"
            v = d[a.ep] = {"name": (d[nr]["name"] + sprak) if nr in d and d[nr].get("name") else a.ep, "status": "plan"}
        v.update(manus=manus, manusAt=now(None))
        v.pop("manusOk", None)   # nytt manus behöver nytt godkännande
    if a.torr:
        d = read("videos")[1]; fn(d); print(json.dumps(d[a.ep], ensure_ascii=False, indent=1)); return
    mutate("videos", fn, f"videos {a.ep}: manus")
    print(f"{a.ep}: manus, {len(manus)} rader")


def cmd_video(a):
    stamp = datetime.datetime.now().strftime("%m%d-%H%M")
    out = os.path.join(tempfile.mkdtemp(), f"{slug(a.ep)}-{stamp}.mp4")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", a.fil, "-vf", "scale=640:-2", "-c:v", "libx264", "-crf", "32",
                    "-preset", "veryfast", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", out], check=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out],
                               capture_output=True, text=True, check=True).stdout)
    url = upload(out, os.path.basename(out))
    rel = os.path.relpath(os.path.abspath(a.fil))

    def fn(d):
        v = d.setdefault(a.ep, {})
        v.update(video=url, duration=round(dur, 1), rendered=now(a.not_), file=rel, status=a.status or v.get("status", "granska"))
        if a.utan_bilder:
            v.pop("stills", None)
        if a.namn:
            v["name"] = a.namn
    mutate("videos", fn, f"videos {a.ep}: ny förhandsvisning")
    print(f"{a.ep}: {url} ({os.path.getsize(out) / 1e6:.1f} MB, {dur:.1f} s)")


def cmd_bilder(a):
    stamp = datetime.datetime.now().strftime("%m%d-%H%M")
    labels = a.etikett or [os.path.splitext(os.path.basename(f))[0] for f in a.fil]
    stills = []
    for n, (f, lbl) in enumerate(zip(a.fil, labels)):
        stills.append({"label": lbl, "src": upload(f, f"{slug(a.ep)}-{stamp}-{n + 1}{os.path.splitext(f)[1].lower()}")})

    def fn(d):
        v = d.setdefault(a.ep, {})
        v.update(stills=stills, rendered=now(a.not_), status=a.status or v.get("status", "granska"))
        v.pop("video", None)
        if a.rader:
            v["layout"] = "rader"
        if a.namn:
            v["name"] = a.namn
    mutate("videos", fn, f"videos {a.ep}: {len(stills)} bilder")
    print(f"{a.ep}: {len(stills)} bilder")


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(required=True)
x = s.add_parser("lista"); x.add_argument("ep", nargs="?"); x.set_defaults(f=cmd_lista)
x = s.add_parser("lokal"); x.set_defaults(f=cmd_lokal)
x = s.add_parser("fixad"); x.add_argument("id", nargs="+"); x.set_defaults(f=cmd_fixad)
x = s.add_parser("kod"); x.add_argument("id", nargs="+"); x.set_defaults(f=cmd_kod)
x = s.add_parser("status"); x.add_argument("status", choices=["plan", "pagar", "granska", "klar", "schemalagd", "live", "arkiv"])
x.add_argument("ep", nargs="+"); x.set_defaults(f=cmd_status)
x.add_argument("--publicering", help='när den går ut, "2026-12-01 05:00"'); x.add_argument("--youtube", help="länken")
x = s.add_parser("manus"); x.add_argument("ep"); x.add_argument("--torr", action="store_true"); x.set_defaults(f=cmd_manus)
for name, f in (("video", cmd_video), ("bilder", cmd_bilder)):
    x = s.add_parser(name); x.add_argument("ep")
    x.add_argument("fil", nargs="+" if name == "bilder" else None)
    x.add_argument("--namn"); x.add_argument("--status", choices=["plan", "pagar", "granska", "klar", "schemalagd", "live", "arkiv"])
    x.add_argument("--not", dest="not_", default="", help="kort notis efter tiden, t.ex. 'förhandsvisning, utan ljud'")
    x.set_defaults(f=f)
s.choices["video"].add_argument("--utan-bilder", action="store_true", help="ta bort gamla stillbilder")
s.choices["bilder"].add_argument("--etikett", nargs="+"); s.choices["bilder"].add_argument("--rader", action="store_true")
if __name__ == "__main__":   # renderlage.py lånar mutate()
    a = p.parse_args()
    a.f(a)
