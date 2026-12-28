# Hjältebilden till 105: rutan 1:13,2 ur slutfilmen, flyttad åt höger (vänsterkanten speglad under strimman).
#   python3 avsnitt/105-blunda-blunda/thumbnail/hjalte.py   → miniatyr-utan-text.png (1280×720)
import subprocess, io, os
from PIL import Image, ImageOps, ImageEnhance
H = os.path.dirname(os.path.abspath(__file__)); T, Z, DX, DY = 73.2, 1.0, 145, 0
b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(T), '-i', H + '/../film/avsnitt-105.mp4', '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
im = Image.open(io.BytesIO(b)).convert('RGB').resize((int(1280 * Z), int(720 * Z)), Image.LANCZOS)
ut = Image.new('RGB', (1280, 720)); ut.paste(ImageOps.mirror(im), (DX - im.width, DY)); ut.paste(im, (DX, DY))
ImageEnhance.Brightness(ut).enhance(1.12).save(H + '/miniatyr-utan-text.png')
