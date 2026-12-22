# /// script
# dependencies=["pillow"]
# ///
"""Delar assets/rekvisita/blabar-klunga så att kaninen kan smaka ett bär: media/bar-ett.png (det främre bäret) och media/bar-2.png (de två som
är kvar; det som det främre bäret skymde fylls med samma bärs runda del).   uv run fframes/dela-bar.py"""
import shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops
HAR = Path(__file__).resolve().parent; F = HAR / '../../../assets/rekvisita/blabar-klunga/cut/blabar-klunga.png'
shutil.copy(F, HAR / 'media/blabar-klunga.png')
im = Image.open(F).convert('RGBA'); W, H = im.size; X, Y, R = 616, 530, 212
def mask(rita):   # fyra gånger så stor, för mjuk kant
    m = Image.new('L', (W * 4, H * 4)); rita(ImageDraw.Draw(m)); return m.resize((W, H), Image.LANCZOS)
cirkel = lambda x, y, r: mask(lambda d: d.ellipse([(x - r) * 4, (y - r) * 4, (x + r) * 4, (y + r) * 4], fill=255))
krona = mask(lambda d: d.polygon([(x * 4, y * 4) for x, y in ((612, 380), (616, 345), (640, 340), (656, 318), (690, 338), (728, 330), (745, 366), (784, 386), (770, 425), (740, 470), (640, 440))], fill=255))
rund = Image.new('RGBA', im.size); rund.paste(im, mask=ImageChops.multiply(cirkel(X, Y, R), im.getchannel('A')))
ett = Image.new('RGBA', im.size); ett.paste(im, mask=ImageChops.multiply(ImageChops.lighter(cirkel(X, Y, R - 4), krona), im.getchannel('A'))); ett.save(HAR / 'media/bar-ett.png')
# de två kvar: runda bär under, originalets bildpunkter ovanpå, utom det främre bäret och dess vita kant
bort = ImageChops.lighter(cirkel(X, Y, R + 12), krona.filter(ImageFilter.MaxFilter(25)))
skarv = ImageChops.multiply(mask(lambda d: d.rectangle([385 * 4, 555 * 4, 470 * 4, 690 * 4], fill=255)), ImageChops.invert(cirkel(223, 523, 206)))   # spetsen mellan bären
bort = ImageChops.lighter(bort, skarv)
kvar = im.copy(); kvar.putalpha(ImageChops.multiply(im.getchannel('A'), ImageChops.invert(bort)))
und = Image.new('RGBA', im.size)
for x, y, r in ((437, 303, 207), (223, 523, 205)):
    b = rund.crop((X - R, Y - R, X + R, Y + R)).resize((2 * r, 2 * r), Image.LANCZOS)
    lager = Image.new('RGBA', im.size); lager.paste(b, (x - r, y - r)); und.alpha_composite(lager)
und.putalpha(ImageChops.multiply(und.getchannel('A'), bort)); und.alpha_composite(kvar); und.save(HAR / 'media/bar-2.png')
