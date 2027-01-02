#!/usr/bin/env python3
"""Tar bort byggmappen target-rust i sessionernas arbetskopior (.claude/worktrees/*). Huvudmappens rörs aldrig.

Sannas ja 2026-12-31: nattstädningen får göra det utan att fråga, eftersom allt i mapparna kan byggas om.
Varje feedbacksession bygger sin egen target-rust (5–36 GB styck, 141 GB på nio kopior den 31/12).
En mapp tas bara bort när inget i den skrivits på TIMMAR timmar (standard 12) och inget program har en fil
öppen i den. Körs cargo eller rustc, eller väntar ett jobb i renderkön, tas ingenting bort alls.
Länkar till huvudmappens target-rust rörs inte.

  python3 verktyg/stada-byggmappar.py [--prov] [timmar]
"""
import json, os, shutil, subprocess, sys, time
from pathlib import Path

prov = "--prov" in sys.argv
timmar = next((float(a) for a in sys.argv[1:] if a.replace(".", "", 1).isdigit()), 12)
har = Path(__file__).resolve().parent
huvud = Path(subprocess.run(["git", "-C", har, "rev-parse", "--path-format=absolute", "--git-common-dir"],
                            capture_output=True, text=True, check=True).stdout.strip()).parent


def lever(pid):
    try:
        os.kill(int(pid), 0)
        return True
    except (ProcessLookupError, ValueError):
        return False
    except PermissionError:
        return True


try:
    ko = [v.get("text", pid) for pid, v in json.load(open("/tmp/lk-renderlage.json")).items() if "slut" not in v and lever(pid)]
except (OSError, ValueError):
    ko = []
if ko:
    sys.exit(f"renderkön är inte tom ({', '.join(ko)}), tar inte bort något")
if subprocess.run(["pgrep", "-x", "cargo|rustc"], capture_output=True).returncode == 0:
    sys.exit("cargo eller rustc körs, tar inte bort något")
oppna = subprocess.run(["lsof", "-Fn"], capture_output=True, text=True, errors="replace").stdout
if not oppna:
    sys.exit("lsof svarade inte, tar inte bort något")

grans = time.time() - timmar * 3600
fore = shutil.disk_usage(huvud).free
for d in sorted((huvud / ".claude" / "worktrees").glob("*/target-rust")):
    if d.is_symlink() or not d.is_dir():
        continue
    if f"{d}/" in oppna:
        print(f"{d.parent.name}: används av ett program, lämnas")
        continue
    senast, storlek = d.lstat().st_mtime, 0
    for rot, mappar, filer in os.walk(d):
        for n in mappar + filer:
            try:
                s = os.lstat(os.path.join(rot, n))
            except OSError:
                continue
            senast, storlek = max(senast, s.st_mtime), storlek + s.st_blocks * 512
    if senast > grans:
        print(f"{d.parent.name}: skriven för {(time.time() - senast) / 3600:.1f} h sedan, lämnas")
        continue
    if not prov:
        shutil.rmtree(d)
    print(f"{d.parent.name}: {storlek / 1e9:.1f} GB {'skulle tas bort' if prov else 'borttagen'}")
print(f"ledigt: {shutil.disk_usage(huvud).free / 2**30:.0f} GB (före {fore / 2**30:.0f})")
