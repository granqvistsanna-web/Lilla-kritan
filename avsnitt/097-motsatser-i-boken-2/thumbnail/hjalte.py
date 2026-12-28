# Hjältebilden till 097: rutan 3:18,9 ur slutfilmen (stor och liten glass), inzoomad.
#   python3 avsnitt/097-motsatser-i-boken-2/thumbnail/hjalte.py   → miniatyr-utan-text.png (1280×720)
import subprocess, io, os
from PIL import Image, ImageEnhance
H = os.path.dirname(os.path.abspath(__file__)); T, X, Y, B = 199, 130, 185, 1500   # utsnittet i 1920-bilden: vänster, överkant, bredd
b = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(T), '-i', H + '/../film/avsnitt-097.mp4', '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout
im = Image.open(io.BytesIO(b)).convert('RGB').crop((X, Y, X + B, Y + B * 9 // 16)).resize((1280, 720), Image.LANCZOS)
ImageEnhance.Color(im).enhance(.88).save(H + '/miniatyr-utan-text.png')
