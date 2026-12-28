#!/usr/bin/env python3
"""Hjälp till bygg-resor.sh.
  bygg-stada.py stada <target-rust/release>        tar bort bussbyggenas mellanfiler (Sannas ja 28/12: efter varje bygge)
  bygg-stada.py farskt <target-rust/release> <bin> <bildmapp>   kod 0 om programmet redan har alla ändringar
Städningen tar cargos egna lås. Pågår ett bygge görs inget, då städar det bygget när det är klart. Programmen rörs aldrig."""
import fcntl, glob, os, re, shutil, sys
vad, R = sys.argv[1], sys.argv[2]
if vad == 'farskt':
    b, media = sys.argv[3], sys.argv[4]
    try:
        start = os.stat(f'{R}/{b}.byggstart').st_mtime
        if os.stat(f'{R}/{b}').st_mtime < start: sys.exit(1)      # bygget efter stämpeln blev aldrig klart
        text = open(f'{R}/{b}.d').read().split(': ', 1)[1]
        filer = [f.replace('\\ ', ' ') for f in re.split(r'(?<!\\)\s+', text.strip())]
        filer += [os.path.join(media, f) for f in os.listdir(media)]
        sys.exit(0 if len(filer) > 50 and all(os.stat(f).st_mtime < start for f in filer) else 1)
    except (OSError, IndexError): sys.exit(1)
las = [open(f, 'r+') for f in sorted(glob.glob(R + '/.cargo*lock'))]
if not las: sys.exit('hittar inte cargos lås, städar inte')
try:
    for f in las: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
except BlockingIOError: print('ett annat bygge pågår, det städar när det är klart'); sys.exit(0)
fore = shutil.disk_usage(R).free
for d in [R + '/build/kresa-stopp', R + '/build/kresa-fika', *glob.glob(R + '/incremental/kresa_stopp*'), *glob.glob(R + '/incremental/kresa_fika*')]:
    shutil.rmtree(d, ignore_errors=True)
print(f'mellanfilerna borttagna, {shutil.disk_usage(R).free / 2**30:.0f} GB ledigt (före {fore / 2**30:.0f})')
