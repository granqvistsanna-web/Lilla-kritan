#!/usr/bin/env python3
"""Öppen statistik för de fyra YouTube-kanalerna, Tiny Crayon TV på Pinterest och lillakritan.se till fliken Statistik på feedbacksidan (statistik.json på grenen `data`).
Körs varje morgon av .github/workflows/statistik.yml. Läser bara det alla ser på youtube.com, pinterest.com och lillakritan.se, utan inloggning.
Undantag: klick och sökord för lillakritan.se ur Google Search Console och Bing, som Sanna valt att visa öppet (2026-12-26). De kräver nycklar i
miljön, GSC_NYCKEL (tjänstkontots JSON) och BING_NYCKEL, och hoppas över utan dem.

  python3 verktyg/kanalstatistik.py              hämta och lägg upp
  python3 verktyg/kanalstatistik.py --till FIL   hämta till en lokal fil (för prov, rör inte GitHub)
  python3 verktyg/kanalstatistik.py --test       kontrollera tolkningen utan nät

Visningstid syns bara i YouTube Studio och hämtas inte: sidan är offentlig. YouTube avrundar visningar över 1 000 per video."""
import base64, collections, concurrent.futures, datetime, json, os, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request

KANALER = {"sv": ("Lilla Kritan", "UCF3--6fXWdcy4gETy3GiQjQ"), "en": ("Tiny Crayon TV", "UCCAv9FC6qpGIYhHSB6xFi6w"),
           "de": ("Kleine Kreide", "UCfMCEVQQx9KNGpcgjaOSPLw"), "pl": ("Mała Kredka", "UCn-yaEQjr-ELkY5qx-bT2Fw")}
SAJT = "https://lillakritan.se/"   # svenska i roten, de andra språken i en/, de/ och pl/
PINTEREST = ("Tiny Crayon TV", "tinycrayontv")
FLIKAR = {"video": "EgZ2aWRlb3PyBgQKAjoA", "short": "EgZzaG9ydHPyBgUKA5oBAA%3D%3D"}
HUVUD = {"User-Agent": "Mozilla/5.0", "Accept-Language": "en-US,en", "Cookie": "SOCS=CAI"}


def hamta(url, data=None):
    body = data and json.dumps({"context": {"client": {"clientName": "WEB", "clientVersion": "2.20261201.00.00", "hl": "en", "gl": "US"}}, **data}).encode()
    req = urllib.request.Request(url, body, {**HUVUD, **({"Content-Type": "application/json"} if data else {})})
    return urllib.request.urlopen(req, timeout=30).read().decode()


def api(namn, **data):
    return json.loads(hamta(f"https://www.youtube.com/youtubei/v1/{namn}?prettyPrint=false", data))


def alla(o, nyckel):
    """Alla värden under `nyckel`, hur djupt de än ligger (YouTube flyttar runt dem)."""
    if isinstance(o, dict):
        if nyckel in o:
            yield o[nyckel]
        o = list(o.values())
    if isinstance(o, list):
        for v in o:
            yield from alla(v, nyckel)


def tal(s):
    """"5.4K views" → 5400, "49,567 views" → 49567, "No views" → 0"""
    if re.match(r"no ", s, re.I):
        return 0
    m = re.match(r"([\d.,]+)\s*([KMB]?)", s)
    if not m:
        raise ValueError(f"inget tal: {s!r}")
    return round(float(m[1].replace(",", "")) * {"": 1, "K": 1e3, "M": 1e6, "B": 1e9}[m[2]])


def sekunder(s):
    n = 0
    for x in s.split(":"):
        n = n * 60 + int(x)
    return n


def typ(titel, sek, short=False):
    """Innehållstypen ur titel och längd. Ordningen avgör: en mix med sånger är en mix, en lucka med en sång är jul."""
    if short:
        return "Shorts"
    if sek >= 12 * 60:
        return "Långa mixar"
    for namn, r in (("Jul", r"^lucka|julkalender|julpussel|christmas"), ("ABC", r"\babc\b|bokstaven|alfabet"),
                    ("Tittut", r"tittut|peekaboo"), ("Pussel och gissa", r"pussel|puzzle|gissa|guess|rate mal"),
                    ("Sånger", r"sång|sangen|\bsong|visa\b|lied\b|piosenka")):
        if re.search(r, titel, re.I):
            return namn
    return "Sagor och bilderböcker"


def tolka(d):
    """Videorna på en sida av fliken Videor eller Shorts."""
    ut = []
    for x in alla(d, "lockupViewModel"):
        texter = [t for t in alla(x.get("metadata"), "content") if isinstance(t, str)]
        v = next((t for t in texter if re.search(r"\bviews?$", t)), None)
        tid = next((b["text"] for b in alla(x, "thumbnailBadgeViewModel") if re.fullmatch(r"[\d:]+", b.get("text", ""))), None)
        if v and tid:   # schemalagda och direktsända saknar visningar eller längd
            ut.append({"id": x["contentId"], "t": texter[0], "v": tal(v), "s": sekunder(tid), "typ": typ(texter[0], sekunder(tid))})
    for x in alla(d, "shortsLockupViewModel"):
        titel, v = re.match(r"(.*), ([^,]+(?:,\d+)* views?) - play Short$", x["accessibilityText"], re.S).groups()   # overlayMetadata saknar ofta visningarna
        ut.append({"id": next(alla(x, "reelWatchEndpoint"))["videoId"], "t": titel, "v": tal(v), "s": 0, "typ": "Shorts"})
    return ut


def kanal(kid):
    sida = json.loads(re.search(r"var ytInitialData = (\{.*?\});</script>", hamta(f"https://www.youtube.com/channel/{kid}/about?hl=en"))[1])
    om = next(a for a in alla(sida, "aboutChannelViewModel") if "subscriberCountText" in a)
    videor = {}
    for param in FLIKAR.values():
        d = api("browse", browseId=kid, params=param)
        # en kanal utan Shorts svarar med sin startsida: läs bara fliken som bad om att vara vald
        vald = next((t for t in alla(d, "tabRenderer") if t.get("selected")), {})
        if vald.get("title") != ("Videos" if param == FLIKAR["video"] else "Shorts"):
            continue
        d = vald
        while True:
            videor.update((v["id"], v) for v in tolka(d))
            nasta = next((c["continuationCommand"]["token"] for i in alla(d, "continuationItemRenderer") for c in alla(i, "continuationEndpoint")), None)
            if not nasta:
                break
            d = api("browse", continuation=nasta)
    return tal(om["subscriberCountText"]), tal(om.get("viewCountText", "0")), list(videor.values())


def pinterest(konto):
    """Det alla ser på profilen: följare, pins ute och pins per tavla. Visningar och klick står bara i Pinterest Analytics.
    None om Pinterest inte svarar som väntat: då står gårdagens siffror kvar."""
    try:
        sida = re.search(r'<script id="__PWS_INITIAL_PROPS__" type="application/json">(.*?)</script>', hamta(f"https://www.pinterest.com/{konto}/"), re.S)
        d = json.loads(sida[1])["initialReduxState"]
        u = next(u for u in d["users"].values() if u.get("username") == konto)
        tavlor = [{"namn": b["name"], "pins": b["pin_count"], "url": b["url"]} for b in d["boards"].values() if b["url"].startswith(f"/{konto}/")]
        return u["follower_count"], u["pin_count"], sorted(tavlor, key=lambda b: -b["pins"])
    except (OSError, KeyError, TypeError, ValueError, StopIteration) as e:
        print(f"Pinterest gick inte att läsa ({e!r}), behåller gårdagens siffror", file=sys.stderr)


def webben():
    """Antal sidor per språk i sajtkartorna, det som Google och Bing får läsa. Klick och sökord: se sok().
    None om sajten inte svarar: då står gårdagens siffror kvar."""
    try:
        return {k: len(re.findall(r"<loc>", hamta(SAJT + ("" if k == "sv" else k + "/") + "sitemap.xml"))) for k in KANALER}
    except OSError as e:
        print(f"lillakritan.se gick inte att läsa ({e!r}), behåller gårdagens siffror", file=sys.stderr)


def post(url, data, **huvud):
    return json.loads(urllib.request.urlopen(urllib.request.Request(url, data, huvud), timeout=30).read())


def google_token(nyckel):
    """Tjänstkontots nyckel → en inloggning som gäller en timme och bara får läsa Search Console."""
    b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=")
    nu, url = int(time.time()), "https://oauth2.googleapis.com/token"
    krav = {"iss": nyckel["client_email"], "scope": "https://www.googleapis.com/auth/webmasters.readonly", "aud": url, "iat": nu, "exp": nu + 3600}
    text = b".".join(b64(json.dumps(x).encode()) for x in ({"alg": "RS256", "typ": "JWT"}, krav))
    with tempfile.NamedTemporaryFile() as f:   # bara läsbar för den egna användaren, borta efteråt
        f.write(nyckel["private_key"].encode())
        f.flush()
        signatur = subprocess.run(["openssl", "dgst", "-sha256", "-sign", f.name], input=text, capture_output=True, check=True).stdout
    kropp = urllib.parse.urlencode({"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": (text + b"." + b64(signatur)).decode()})
    return post(url, kropp.encode())["access_token"]


def google_sok(nyckel, idag):
    token, adress = google_token(json.loads(nyckel)), f"https://www.googleapis.com/webmasters/v3/sites/{urllib.parse.quote(SAJT, safe='')}/searchAnalytics/query"
    def fraga(dagar, **mer):
        d = {"startDate": str(idag - datetime.timedelta(dagar)), "endDate": str(idag), "dataState": "all", **mer}
        svar = post(adress, json.dumps(d).encode(), **{"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
        return [[*r.get("keys", []), int(r["clicks"]), int(r["impressions"])] for r in svar.get("rows", [])]
    ut = {"dagar": fraga(90, dimensions=["date"]), "ord": fraga(28, dimensions=["query"], rowLimit=10)}
    try:
        ut["ai"] = next(iter(fraga(28, scope="generativeAi")), [0, 0])   # Googles AI-svar
    except OSError as e:
        print(f"Googles AI-siffror gick inte att läsa ({e!r})", file=sys.stderr)
    return ut


def bing_tolka(dagar, fragor, idag):
    dag = lambda r: datetime.datetime.fromtimestamp(int(re.search(r"\((\d+)", r["Date"])[1]) / 1000, datetime.timezone.utc).date()
    ord_ = collections.defaultdict(lambda: [0, 0])
    for r in fragor:
        if (idag - dag(r)).days <= 28:
            ord_[r["Query"]][0] += r["Clicks"]
            ord_[r["Query"]][1] += r["Impressions"]
    return {"dagar": sorted([str(dag(r)), r["Clicks"], r["Impressions"]] for r in dagar if (idag - dag(r)).days <= 90),
            "ord": sorted(([q, *n] for q, n in ord_.items()), key=lambda r: (-r[1], -r[2]))[:10]}


def bing_sok(nyckel, idag):
    las = lambda m: json.loads(hamta(f"https://ssl.bing.com/webmaster/api.svc/json/{m}?" + urllib.parse.urlencode({"siteUrl": SAJT, "apikey": nyckel})))["d"]
    return bing_tolka(las("GetRankAndTrafficStats"), las("GetQueryStats"), idag)


def sok(idag):
    """Klick, visningar och sökord för lillakritan.se. En tjänst utan nyckel eller svar saknas i svaret: då står gårdagens siffror kvar."""
    ut = {}
    for namn, f, miljo in (("google", google_sok, "GSC_NYCKEL"), ("bing", bing_sok, "BING_NYCKEL")):
        if os.environ.get(miljo):
            try:
                ut[namn] = f(os.environ[miljo], idag)
            except (OSError, KeyError, TypeError, ValueError, subprocess.CalledProcessError) as e:
                svar = re.sub(re.escape(os.environ[miljo]), "***", e.read().decode(errors="replace"))[:200] if hasattr(e, "read") else ""
                print(f"{namn} gick inte att läsa ({type(e).__name__} {getattr(e, 'code', '')} {svar}), behåller gårdagens siffror", file=sys.stderr)   # aldrig hela felet: det kan innehålla nyckeln
    return ut


def publicerad(vid):
    """Exakt publiceringsdag. GitHubs maskiner får inte svaret av YouTube (2026-12-24); då blir det dagens datum, högst en dag fel
    för en ny film. Skapas statistik.json om från början måste den därför köras från datorn, annars får alla videor samma dag."""
    try:
        m = api("player", videoId=vid)["microformat"]["playerMicroformatRenderer"]
        return m["publishDate"][:10]
    except (KeyError, OSError):
        return datetime.date.today().isoformat()


def uppdatera(gammal, hamtat, idag, datum=publicerad, pin=None, webb=None, sokt=None):
    kand = {v["id"]: v["d"] for v in gammal.get("videor", [])}
    nya = [v["id"] for _, _, vs in hamtat.values() for v in vs if v["id"] not in kand]
    with concurrent.futures.ThreadPoolExecutor(6) as p:
        kand.update(zip(nya, p.map(datum, nya)))
    ut = {"at": int(datetime.datetime.now().timestamp()), "kanaler": {}, "videor": []}
    for k, (folj, visn, videor) in hamtat.items():
        fore = sum(v["k"] == k for v in gammal.get("videor", []))
        if len(videor) < fore / 2:   # YouTube har bytt format: behåll hellre gårdagens siffror
            raise SystemExit(f"{k}: bara {len(videor)} av {fore} videor lästes, sparar inget")
        dagar = [d for d in gammal.get("kanaler", {}).get(k, {}).get("dagar", []) if d[0] != idag] + [[idag, folj, visn]]
        ut["videor"] += [{**v, "k": k, "d": kand[v["id"]]} for v in videor]
        ut["kanaler"][k] = {"namn": KANALER[k][0], "id": KANALER[k][1], "start": min([kand[v["id"]] for v in videor] or [idag]), "dagar": dagar}
    p = gammal.get("pinterest")
    if pin:
        dagar = [d for d in (p or {}).get("dagar", []) if d[0] != idag] + [[idag, pin[0], pin[1]]]
        p = {"namn": PINTEREST[0], "konto": PINTEREST[1], "dagar": dagar, "tavlor": pin[2]}
    if p:
        ut["pinterest"] = p
    w = gammal.get("webb")
    if webb:
        w = {"dagar": [d for d in (w or {}).get("dagar", []) if d[0] != idag] + [[idag, sum(webb.values()), webb]]}
    if w:
        ut["webb"] = w
    s = {**gammal.get("sok", {}), **(sokt or {})}
    if s:
        ut["sok"] = s
    return ut


def test():
    assert [tal(x) for x in ("5.4K views", "49,567 views", "No views", "1 view", "117 subscribers")] == [5400, 49567, 0, 1, 117]
    assert [sekunder(x) for x in ("2:21", "1:08:48")] == [141, 4128]
    for t, s, r in (("Lucka 14 ❤️ Röda sången | Julkalender", 150, "Jul"), ("Kritans ABC: Bokstaven J", 250, "ABC"), ("Bruna sången | Barnsång", 200, "Sånger"),
                    ("Färgsånger 1", 1578, "Långa mixar"), ("Das Schwein badet | Bilderbuch", 271, "Sagor och bilderböcker"), ("Guess the Animal Sound!", 684, "Pussel och gissa")):
        assert typ(t, s) == r, (t, typ(t, s))
    sh = lambda n: tolka({"shortsLockupViewModel": {"accessibilityText": f"Hej, hopp, {n} views - play Short", "reelWatchEndpoint": {"videoId": "x"}}})[0]
    assert (sh("1,234")["v"], sh("1,234")["t"], sh("No")["v"]) == (1234, "Hej, hopp", 0)
    v = {"id": "a", "t": "A", "v": 1, "s": 1, "typ": "ABC"}
    ett = uppdatera({}, {"sv": (5, 50, [v])}, "2026-12-01", lambda _: "2026-11-09")
    tva = uppdatera(ett, {"sv": (7, 90, [v])}, "2026-12-02", lambda _: 1 / 0)
    assert tva["kanaler"]["sv"]["dagar"] == [["2026-12-01", 5, 50], ["2026-12-02", 7, 90]] and tva["videor"][0]["d"] == "2026-11-09"
    assert len(uppdatera(tva, {"sv": (8, 95, [v])}, "2026-12-02")["kanaler"]["sv"]["dagar"]) == 2   # två körningar samma dag = en punkt
    tre = uppdatera(tva, {"sv": (8, 95, [v])}, "2026-12-03", pin=(0, 16, []), webb={"sv": 3, "en": 2})
    assert uppdatera(tre, {"sv": (8, 95, [v])}, "2026-12-04")["pinterest"]["dagar"] == [["2026-12-03", 0, 16]]   # Pinterest svarar inte: gårdagens står kvar
    assert uppdatera(tre, {"sv": (8, 95, [v])}, "2026-12-04")["webb"]["dagar"] == [["2026-12-03", 5, {"sv": 3, "en": 2}]]
    fyra = uppdatera(tre, {"sv": (8, 95, [v])}, "2026-12-04", sokt={"google": 1, "bing": 1})
    assert uppdatera(fyra, {"sv": (8, 95, [v])}, "2026-12-05", sokt={"bing": 2})["sok"] == {"google": 1, "bing": 2}
    rad = lambda ms, k, n, q="kanin": {"Date": f"/Date({ms}-0700)/", "Clicks": k, "Impressions": n, "Query": q}
    ny, gml = 1798243200000, 1790000000000   # 2026-12-26 och september
    assert bing_tolka([rad(ny, 1, 5), rad(gml, 9, 9)], [rad(ny, 1, 5), rad(ny, 2, 3), rad(gml, 9, 9), rad(ny, 0, 1, "ko")], datetime.date(2026, 12, 27)) == \
        {"dagar": [["2026-12-26", 1, 5]], "ord": [["kanin", 3, 8], ["ko", 0, 1]]}
    try:
        uppdatera(tva, {"sv": (8, 95, [])}, "2026-12-03")
    except SystemExit:
        return print("ok")
    raise AssertionError("tom hämtning skulle ha stoppats")


def main():
    if "--test" in sys.argv:
        return test()
    with concurrent.futures.ThreadPoolExecutor(4) as p:
        hamtat = dict(zip(KANALER, p.map(lambda k: kanal(k[1]), KANALER.values())))
    idag, pin, webb = datetime.date.today().isoformat(), pinterest(PINTEREST[1]), webben()
    sokt = sok(datetime.date.today())
    for k, (f, v, vs) in hamtat.items():
        print(f"{KANALER[k][0]:<15} {f:>5} följare {v:>7} visningar {len(vs):>4} videor")
    if pin:
        print(f"{'Pinterest':<15} {pin[0]:>5} följare {pin[1]:>7} pins ute {len(pin[2]):>4} tavlor")
    if webb:
        print(f"lillakritan.se  {webb} sidor")
    for n, d in sokt.items():
        print(f"{n:<15} {sum(r[1] for r in d['dagar']):>5} klick på 90 dagar")
    if "--till" in sys.argv:
        fil = sys.argv[sys.argv.index("--till") + 1]
        gammal = json.load(open(fil)) if os.path.exists(fil) else {}
        return json.dump(uppdatera(gammal, hamtat, idag, pin=pin, webb=webb, sokt=sokt), open(fil, "w"), ensure_ascii=False)
    from feedback import REPO, mutate
    if subprocess.run(["gh", "api", f"repos/{REPO}/contents/statistik.json?ref=data"], capture_output=True).returncode:   # första gången
        subprocess.run(["gh", "api", "-X", "PUT", f"repos/{REPO}/contents/statistik.json", "-f", "message=statistik.json", "-f", "branch=data", "-f", "content=e30K"], check=True, capture_output=True)

    def skriv(d):
        ny = uppdatera(d, hamtat, idag, pin=pin, webb=webb, sokt=sokt)
        d.clear()
        d.update(ny)
    mutate("statistik", skriv, f"statistik {idag}")


if __name__ == "__main__":
    main()
