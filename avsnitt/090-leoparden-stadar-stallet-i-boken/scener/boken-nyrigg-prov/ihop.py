# Sätter ihop provets filmbitar sida vid sida (gammal | ny), utsnittet följer leoparden: python3 ihop.py → nyrigg-prov.mp4
import subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('../../../../produktion/kritans-resa/nalle-flow/intro/media/Fredoka-Bold.ttf', 54)
def las(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE, check=True).stdout, np.uint8).reshape(-1, 1080, 1920, 3)
def spar(nycklar, n, a):   # leopardens mitt i bild, mjukt utjämnad
    x = np.interp(np.arange(-40, n + 40) / 30 + a, *zip(*nycklar)); k = np.hanning(25); return np.convolve(x, k / k.sum(), 'same')[40:40 + n]
BITAR = [('39.3', 960, 1080, 0, [(39.3, 1216), (39.8, 1131), (40.1, 1190), (40.3, 1281), (40.5, 1379), (40.75, 1510), (41.0, 1500), (41.25, 1350), (42.0, 966), (44.3, 966)]), ('65.4', 780, 878, 80, [(65.6, 1010), (65.73, 997), (65.9, 885), (66.1, 755), (71, 755)])]
ut = subprocess.Popen('ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 30 -i - -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart nyrigg-prov.mp4'.split(), stdin=subprocess.PIPE)
for namn, w, h, y, nyck in BITAR:
    G, N = las(f'stills/film-gammal-{namn}.mp4'), las(f'stills/film-ny-{namn}.mp4'); n = min(len(G), len(N)); s0 = 4 if namn == '65.4' else 0; xs = spar(nyck, n, float(namn))
    for i in range(s0, n):
        bild = Image.new('RGB', (1920, 1080)); x = float(np.clip(xs[i] - w / 2, 0, 1920 - w))
        for j, V in enumerate((G, N)): bild.paste(Image.fromarray(V[i]).resize((958, 1080), Image.BICUBIC, box=(x, y, x + w, y + h)), (j * 962, 0))
        d = ImageDraw.Draw(bild); d.rectangle((958, 0, 961, 1080), fill='white')
        for j, t in enumerate(('Gammal', 'Ny')): d.rounded_rectangle((j * 962 + 24, 984, j * 962 + 64 + d.textlength(t, F), 1060), 24, fill='white'); d.text((j * 962 + 44, 988), t, font=F, fill='#2A2622')
        ut.stdin.write(bild.tobytes())
ut.stdin.close(); ut.wait()
