"""Hjälten till Fordon-mixens miniatyr: fyra rutor (som resa-mixen) med var sitt fordon ur avsnittens hjältebilder. Inga nya bilder.
Kör från repots rot: python3 produktion/youtube/mix/fordon-mix/thumbnail/hjalte.py"""
import glob
from PIL import Image
W, H, X0, XM, YM, G = 1280, 720, 440, 865, 360, 5     # X0 ligger under strimman; rutorna möts i XM, YM med en vit springa
def bild(n): return Image.open(glob.glob(f'avsnitt/{n}-*/thumbnail/miniatyr-utan-text.png')[0]).convert('RGB').resize((W, H), Image.LANCZOS)
def flygplan():                                      # fågeln uppe till höger bort: himlen är jämn i sidled, så en tom bit kopieras dit
    im = bild('087'); im.paste(im.crop((700, 30, 940, 280)), (1040, 30)); return im
def ruta(duk, im, box, mitt, bredd):
    """mitt = punkten i hjältebilden som hamnar mitt i rutan, bredd = hur mycket av bilden som syns."""
    b, h = box[2] - box[0], box[3] - box[1]; hojd = bredd * h / b
    x = min(max(mitt[0] - bredd / 2, 0), W - bredd); y = min(max(mitt[1] - hojd / 2, 0), H - hojd)
    duk.paste(im.resize((b, h), Image.LANCZOS, box=(x, y, x + bredd, y + hojd)), box[:2])
duk = Image.new('RGB', (W, H), 'white')
ruta(duk, flygplan(), (X0, 0, XM - G, YM - G), (840, 420), 740)
ruta(duk, bild('082'), (XM + G, 0, W, YM - G), (830, 290), 680)
ruta(duk, bild('012'), (X0, YM + G, XM - G, H), (830, 330), 720)
ruta(duk, bild('011'), (XM + G, YM + G, W, H), (900, 350), 700)
duk.save('produktion/youtube/mix/fordon-mix/thumbnail/miniatyr-utan-text.png')
