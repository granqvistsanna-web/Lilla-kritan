# /// script
# dependencies = ["pillow"]
# ///
"""Grodans delar (kropp, framben, lår, fot) till media/, ur ABC G:s delning (produktion/youtube/alfabet/abc-g-recept-3/dela-groda.py).
Varje bild får ett eget mått (1–4 genomskinliga kolumner till höger): fframes blandar ihop bilder med samma mått, se format/fframes.md.
Kör i repots rot: uv run avsnitt/092-…/fframes/dela-groda.py"""
from pathlib import Path
from PIL import Image
for i, n in enumerate(['fram', 'body', 'fot', 'lar'], 1):
    d = Image.open(f'assets/rekvisita/groda-abc/cut/groda-{n}.png').convert('RGBA')
    d.crop((0, 0, d.width + i, d.height)).save(Path(__file__).parent / 'media' / f'groda-{n}.png')
