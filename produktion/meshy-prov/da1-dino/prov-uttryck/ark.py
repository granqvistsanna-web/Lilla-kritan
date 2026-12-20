"""Kontaktark med en stillbild per uttryck: python3 ark.py [namn,namn …] [--ut ark.jpg]
Renderar varje uttryck på sin toppbild (uttryck.rs: tredje talet) med cargo run -- frame och sätter ihop med namn under."""
import os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
HAR = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HAR, 'src/uttryck.rs')).read()
alla = [(m.group(1), float(m.group(2))) for m in re.finditer(r'\("([a-z-]+)",\s*(?:LUGN|ut!\(.*?\)),\s*([\d.]+)\)', src)]
args = [a for a in sys.argv[1:] if not a.startswith('--')]
ut = sys.argv[sys.argv.index('--ut') + 1] if '--ut' in sys.argv else os.path.join(HAR, 'stills/ark.jpg')
valda = [a for a in alla if not args or a[0] in args[0].split(',')]
D = 2.4
tider = [f'{i * D + t:.2f}s' for i, (_, t) in enumerate(valda)]
mapp = os.path.join(HAR, 'stills/bilder'); os.makedirs(mapp, exist_ok=True)
env = dict(os.environ, UTTR_LISTA=','.join(n for n, _ in valda), UTTR_D=str(D))
subprocess.run(['cargo', 'run', '--release', '-q', '--', 'frame', *tider, '-o', mapp, '--scale', '0.5'], cwd=HAR, env=env, check=True)
# beskär runt huvudet (halvnära → närbild) och sätt i rutnät
W, H, K = 560, 420, 5
rader = (len(valda) + K - 1) // K
ark = Image.new('RGB', (K * W, rader * (H + 44)), '#F6EFE4')
f = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf', 28)
for i, ((namn, _), t) in enumerate(zip(valda, tider)):
    b = Image.open(os.path.join(mapp, f'{t}.png')).convert('RGB')
    b = b.crop((90, 0, 90 + 640, 480)).resize((W, H))
    b.save(os.path.join(mapp, f'{namn}.jpg'), quality=90)
    x, y = (i % K) * W, (i // K) * (H + 44)
    ark.paste(b, (x, y))
    ImageDraw.Draw(ark).text((x + W / 2, y + H + 22), namn, fill='#7A2440', font=f, anchor='mm')
ark.save(ut, quality=88)
print(ut)
