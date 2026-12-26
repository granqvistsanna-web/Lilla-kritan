#!/usr/bin/env python3
"""Provbilden för ABC väska D och F: samma ark som M, R och L (abc-vaska-m/skript/provbild.py), med de här bokstävernas saker.
  uv run --with pillow --with numpy --with scipy --with opencv-python-headless produktion/youtube/alfabet/abc-vaska-d/skript/provbild.py d
"""
from pathlib import Path
P = Path(__file__).resolve().parents[2] / "abc-vaska-m/skript/provbild.py"
D = {"d": dict(vagg="F6D9E8", golv="FBEDF4", vaska="cerise", plagg="halsduk-lang/cut/halsduk-hel", ritad="drake-rod/cut/drake-abc", extra=[],
    saker=[("duk-rutig/cut/duk-rutig", 1), ("dominobrickor/cut/dominobrickor", 1), ("vindsnurra/cut/vindsnurra", 0), ("../../produktion/youtube/alfabet/abc-vaska/d/media/diadem", 1), ("dyna-rund/cut/dyna-rund", 1)]),
  "f": dict(vagg="DBE8D8", golv="EEF4EC", vaska="skogsgron", plagg="sjomansmossa/cut/mossa-hel", ritad="flotte/cut/flotte", extra=[],
    saker=[("fiskespo/cut/fiskespo", 1), ("flytvast/cut/flytvast", 1), ("bat-trabat/cut/bat", 0), ("ficklampa/cut/ficklampa", 1), ("flaska-brev/cut/flaska", 1)])}
s = P.read_text().replace("b = sys.argv[1]; f = F[b]", "F.update(D); b = sys.argv[1]; f = F[b]")
exec(compile(s, str(P), "exec"), {"__file__": str(P), "D": D, "__name__": "__main__"})
