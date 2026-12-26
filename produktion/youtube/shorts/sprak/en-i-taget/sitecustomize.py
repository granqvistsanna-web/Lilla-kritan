# Läses in av qa.sh (PYTHONPATH): verktyg/qa-scen.py kör annars fyra whisper samtidigt. Samma kontroller, en i taget (MANAGER 2026-12-26).
import concurrent.futures as c
_i = c.ThreadPoolExecutor.__init__
c.ThreadPoolExecutor.__init__ = lambda s, max_workers=None, *a, **k: _i(s, 1, *a, **k)
