"""Sparar mixhjältarna som 1280×720 i mixens thumbnail/elevenlabs/ (senaste tagningen). Brandbilen flyttas åt höger, bakgrunden speglas ut. Körs från repots rot."""
import os
from PIL import Image, ImageOps
M = 'produktion/youtube/mix'
for id in ['mix-abc-a-d', 'mix-abc-e-h', 'mix-abc-a-j', 'abc-a-h-en', 'abc-i-p-en', 'christmas-stories-en', 'gissa-bondgarden', 'gissa-fordon', 'gissa-lekplatsen']:
    f = next(p for v in ('v3', 'v2', 'v1') if os.path.exists(p := f'{M}/hjaltar-elevenlabs/{v}/{id}.png'))
    b = ImageOps.fit(Image.open(f), (1280, 720), Image.LANCZOS)
    if id == 'gissa-fordon':
        b = b.resize((1408, 792), Image.LANCZOS); r = Image.new('RGB', (2816, 792)); r.paste(ImageOps.mirror(b), (0, 0)); r.paste(b, (1408, 0))
        x = 1408 - 230; b = r.crop((x, 52, x + 1280, 772))
    if dx := {'abc-a-h-en': 46, 'mix-abc-e-h': 22}.get(id):   # gruppen lite åt höger, fri från strimman
        r = Image.new('RGB', (2560, 720)); r.paste(ImageOps.mirror(b), (0, 0)); r.paste(b, (1280, 0)); b = r.crop((1280 - dx, 0, 2560 - dx, 720))
    d = f'{M}/{id}{"-liggande" if id.startswith("gissa") else ""}/thumbnail/elevenlabs'; os.makedirs(d, exist_ok=True)
    b.save(f'{d}/miniatyr-utan-text.png')
