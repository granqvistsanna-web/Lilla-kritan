# Hjältebilden till 094: äpplet, apelsinen och päronet (filmens egna frukter med ansikte) dansar på filmens lila botten.
#   python3 avsnitt/094-frukten-dansar/thumbnail/hjalte.py   → miniatyr-utan-text.png (1280×720)
import subprocess, io, os
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); K = 2
b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '70.9', '-i', H + '/../film/avsnitt-094.mp4', '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
f = Image.open(io.BytesIO(b)).convert('RGB').resize((1280, 720), Image.LANCZOS)
rad = f.crop((20, 0, 60, 720)).resize((1, 720), Image.BOX).filter(ImageFilter.GaussianBlur(2)); bg = rad.resize((1280 * K, 720 * K), Image.BICUBIC).convert('RGBA')   # bottnen rad för rad
def frukt(nr, x, fot, hojd, vrid, luft):   # mitten x, fotens y på golvet, höjd, lutning, hur högt den hoppar
    global bg
    im = Image.open(f'{H}/../fframes/data/bilder/{nr}.png').convert('RGBA'); im = im.resize((round(im.width * hojd * K / im.height), hojd * K), Image.LANCZOS).rotate(vrid, Image.BICUBIC, expand=True)
    sk = Image.new('RGBA', bg.size); r = im.width / 2 * (.8 - luft / 400)
    ImageDraw.Draw(sk).ellipse((x * K - r, fot * K - r * .16, x * K + r, fot * K + r * .16), fill=(95, 65, 140, 120 - luft // 2)); bg = Image.alpha_composite(bg, sk.filter(ImageFilter.GaussianBlur(9 * K)))
    lager = Image.new('RGBA', bg.size); lager.paste(im, (round(x * K - im.width / 2), round((fot - luft) * K - im.height)), im); bg = Image.alpha_composite(bg, lager)
frukt(9, 612, 610, 285, 9, 80)
frukt(13, 1130, 610, 350, -9, 60)
frukt(2, 890, 660, 375, -4, 0)
bg.convert('RGB').resize((1280, 720), Image.LANCZOS).save(H + '/miniatyr-utan-text.png')
