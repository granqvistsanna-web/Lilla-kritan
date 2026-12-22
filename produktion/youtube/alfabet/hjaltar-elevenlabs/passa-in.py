"""Flyttar in tre hjältar rätt i miniatyren (skala, höger, ner; bakgrunden speglas ut i kanten). Körs från repots rot."""
from PIL import Image, ImageOps
R = 'produktion/youtube/alfabet'
for kalla, l, en, s, dx, dy in [('v2/o', 'o', '', 1.15, -.10, -.10), ('v2/i-en', 'i', '-en', 1.0, .055, .05), ('v4/g-en', 'g', '-en', 1.0, .075, 0)]:
    b = ImageOps.fit(Image.open(f'{R}/hjaltar-elevenlabs/{kalla}.png'), (1280, 720), Image.LANCZOS)
    b = b.resize((round(1280 * s), round(720 * s)), Image.LANCZOS); W, H = b.size
    stor = Image.new('RGB', (W * 2, H * 2))   # spegling åt vänster och uppåt
    stor.paste(ImageOps.mirror(ImageOps.flip(b)), (0, 0)); stor.paste(ImageOps.flip(b), (W, 0)); stor.paste(ImageOps.mirror(b), (0, H)); stor.paste(b, (W, H))
    x, y = W - round(dx * 1280), H - round(dy * 720)
    stor.crop((x, y, x + 1280, y + 720)).save(f'{R}/abc-{l}-recept-3/thumbnail/flow/miniatyr-utan-text{en}.png')
