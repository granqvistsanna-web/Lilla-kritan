#!/usr/bin/env python3
"""<mapp>/ → <mapp>-matt/: samma bilder, men varje bild får ett eget mått. fframes 1.5.0 skiljer bilder i sin cache på
minnesadress + bredd + höjd, så två lika stora bilder kan byta plats i enstaka bildrutor, även med OnePipeline (115 25/12: en
spade bakom älgen och måndagens märke med tisdagens bild, olika rutor varje rendering). Se Fallgropar i format/fframes.md.

    python3 verktyg/egna-matt.py avsnitt/NNN-namn/fframes/media [--forst vaggkorn.png …]

Peka sedan `include_media_dir!` och `rerun-if-changed` i build.rs på media-matt. Kör om när något i media/ ändras, före cargo build.

Bilderna ritas i en fast ruta, så de genomskinliga raderna läggs lika på båda sidor: inget flyttas, bilden krymper högst
0,5 %. En bild med ensamt mått rörs inte. Bland lika stora får --forst-bilderna minst (den första ingenting: ge dit det som
läggs kant i kant, som väggkornet), sedan kroppar och nosar. Byggd på 113:s fframes/bygg-media.py.
"""
from pathlib import Path
import shutil, sys
from PIL import Image

arg = sys.argv[1:]
forst = arg[arg.index("--forst") + 1:] if "--forst" in arg else []
inn = Path(arg[0])
ut = inn.with_name(inn.name + "-matt")
ut.mkdir(exist_ok=True)
STEG = sorted(((a, b) for a in range(8) for b in range(8)), key=lambda p: (max(p), sum(p)))
rang = lambda f: (forst.index(f.name) if f.name in forst else len(forst), "body" not in f.name, "nos" not in f.name, f.name)
filer = [f for f in inn.iterdir() if f.is_file()]
for f in set(ut.iterdir()) - {ut / f.name for f in filer}: f.unlink()   # bilder som tagits bort ur media/
sedda, storst = set(), 0
for f in sorted(filer, key=rang):
    if f.suffix != ".png":
        shutil.copyfile(f, ut / f.name)
        continue
    im = Image.open(f).convert("RGBA")
    w, h = im.size
    a, b = next(s for s in STEG if (w + s[0], h + s[1]) not in sedda)
    sedda.add((w + a, h + b))
    storst = max(storst, a / w, b / h)
    ny = Image.new("RGBA", (w + a, h + b), (0, 0, 0, 0))
    ny.paste(im, (a // 2, b // 2))
    ny.save(ut / f.name)
assert len(sedda) == sum(f.suffix == ".png" for f in filer)
print(f"{len(sedda)} bilder i {ut}, alla med eget mått (störst tillägg {storst:.2%})")
