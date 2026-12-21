#!/usr/bin/env python3
"""Renderar ett klipp ur scenens klipp.json i full kvalitet och laddar upp det som nästa tagning (format/klipp-for-klipp.md).

  python3 verktyg/rendera-klipp.py <scenmapp> <klippnamn> [--not "vad som ändrats"]
  python3 verktyg/rendera-klipp.py <scenmapp> --alla            alla klipp som inte är godkända på feedbacksidan

Kör render.mjs --fran --till genom verktyg/rendera-plats.sh (högst två tunga jobb), flyttar filmen till
<scenmapp>/klipp/<klippnamn>-vN.mp4 och kör feedback.py klipp.
"""
import argparse, glob, json, os, re, shutil, subprocess, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(REPO, "verktyg"))
p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("scen"); p.add_argument("namn", nargs="?"); p.add_argument("--alla", action="store_true")
p.add_argument("--not", dest="not_", default="")
a = p.parse_args()
os.chdir(REPO)
scen = os.path.relpath(os.path.abspath(a.scen))
lista = json.load(open(os.path.join(scen, "klipp.json"), encoding="utf-8"))
if a.alla:
    import importlib.util
    spec = importlib.util.spec_from_file_location("fb", os.path.join(REPO, "verktyg", "feedback.py")); fb = importlib.util.module_from_spec(spec)
    sys.argv = ["feedback.py"]; spec.loader.exec_module(fb)
    klar = {k["namn"] for k in fb.read("videos")[1].get(lista["ep"], {}).get("klipp") or [] if k.get("status") == "godkand"}
    namn = [k["namn"] for k in lista["klipp"] if k["namn"] not in klar]
elif a.namn:
    namn = [a.namn]
else:
    raise SystemExit("ange ett klippnamn eller --alla")

os.makedirs(os.path.join(scen, "klipp"), exist_ok=True)
for n in namn:
    k = next((k for k in lista["klipp"] if k["namn"] == n), None)
    if not k:
        raise SystemExit(f"{n} finns inte i {scen}/klipp.json")
    v = 1 + max([int(re.search(r"-v(\d+)\.mp4$", f)[1]) for f in glob.glob(os.path.join(scen, "klipp", f"{n}-v*.mp4"))] or [0])
    ut = os.path.join(scen, "klipp", f"{n}-v{v}.mp4")
    cmd = ["bash", "verktyg/rendera-plats.sh", "node", lista.get("render", "produktion/three-rum/render.mjs"), scen,
           "--fran", f"{k['fran']:g}", "--till", f"{k['till']:g}"] + (["--fraga", lista["fraga"]] if lista.get("fraga") else [])
    print("renderar", n, f"v{v}:", " ".join(cmd), flush=True)
    subprocess.run(cmd, check=True)
    # render.mjs utan --ut skriver <scenmapp>/<scen>-<fran>-<till>.mp4 (talen som JS skriver dem), med ljudet ur effekt-wav:en (--ut ger en stum bit)
    shutil.move(os.path.join(scen, f"{os.path.basename(scen)}-{k['fran']:g}-{k['till']:g}.mp4"), ut)
    subprocess.run([sys.executable, "verktyg/feedback.py", "klipp", lista["ep"], n, ut, "--not", a.not_], check=True)
