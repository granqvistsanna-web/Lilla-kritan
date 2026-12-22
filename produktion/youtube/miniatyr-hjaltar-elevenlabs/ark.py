"""Jämförelsen gammal mot ny för alla tretton, med mobilstorlek (168 px) bredvid."""
import glob, os
from PIL import Image, ImageDraw
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
I = '015 016 040 046 047 050 070 071 081 082 083 084 085'.split()
b = Image.new('RGB', (2*1190, 7*300), 'white'); d = ImageDraw.Draw(b)
for n, i in enumerate(I):
    t = glob.glob(f'avsnitt/{i}-*/thumbnail')[0]; f = 'miniatyr-strimma-en.png' if i in ('040', '047', '050') else 'miniatyr-strimma.png'
    x, y = n % 2 * 1190, n // 2 * 300
    for j, u in enumerate((t, t + '/flow')):
        im = Image.open(f'{u}/{f}').convert('RGB'); assert im.size == (1280, 720)
        d.text((x + 5 + j*495, y + 4), f"{i} {('gammal', 'ny')[j]}", fill='black')
        b.paste(im.resize((488, 274), Image.LANCZOS), (x + 5 + j*495, y + 18)); b.paste(im.resize((168, 94), Image.LANCZOS), (x + 1000, y + 18 + j*110))
b.save('produktion/youtube/miniatyr-hjaltar-elevenlabs/jamforelse-alla.jpg', quality=90)
