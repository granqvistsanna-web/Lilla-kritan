"""Provar varje plats i dalen ur åtta kameralägen (Sanna 24/12: "try them from diffrent camera angles") och gör ett ark per plats.
Kör från repots rot: python3 produktion/da2/platser/vinklar.py   (skriver dal-vinklar.json, renderar och lägger arken i stills/vinklar/)"""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
P = Path(__file__).parent; NAMN = ['1-skogen', '2-stora-angen', '3-dammen', '4-klippan', '5-jattarnas-stig', '6-stenbacken']
VYER = [('Helbild', {}, 0), ('Helbild, 7 m åt vänster', {}, -7), ('Helbild, 7 m åt höger', {}, 7), ('Sned vinkel', {'vrid': 24}, 0),
        ('Halvbild', {'hojd': 2.8, 'y': 1.2, 'hor': .47}, 0), ('Halvbild, sned', {'hojd': 2.8, 'y': 1.2, 'hor': .47, 'vrid': -22}, 0), ('Närbild', {'hojd': 1.75, 'y': 1.15, 'hor': .52}, 0), ('Låg kamera', {'hojd': 3.7, 'y': .55, 'hor': .74}, 0)]
lagen = []
for L in json.loads((P / 'dal.json').read_text()):
    nara = {k: {**L[k], 'z': 1.25 * (1 if L[k]['z'] > L['lilla' if k == 'rosa' else 'rosa']['z'] else -1)} for k in ('rosa', 'lilla')}   # i de nära utsnitten står dinorna intill varandra
    for namn, vy, dz in VYER:
        S = {**L, 'kam': L['kam'] + dz} if not vy.get('hojd') else {**L, **nara}
        if vy: S['vy'] = dict(vy)
        if namn == 'Närbild': S['vy']['dz'] = nara['rosa']['z'] + (-.45 if L['rosa'].get('rot') else .45); del S['lilla']   # bara den som reagerar: den andra skärs annars av bildkanten
        if namn == 'Sned vinkel': S['vy']['dz'] = (L['rosa']['z'] + L['lilla']['z']) / 2
        lagen.append(S)
(P / 'dal-vinklar.json').write_text(json.dumps(lagen))
if '--torr' not in sys.argv:
    subprocess.run(['bash', 'verktyg/rendera-plats.sh', 'node', 'produktion/three-rum/render.mjs', str(P), *map(str, range(len(lagen))), '--sida', 'dal.html', '--fraga', 'kritig&ljus&lagen=dal-vinklar.json'], check=True)
ut = P / 'stills/vinklar'; ut.mkdir(exist_ok=True); F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 30); B, Hh = 960, 540
for i, n in enumerate(NAMN):
    A = Image.new('RGB', (4 * B + 30, 2 * Hh + 10), (40, 40, 40)); r = ImageDraw.Draw(A)
    for j, (namn, _, _) in enumerate(VYER):
        x, y = (j % 4) * (B + 10), (j // 4) * (Hh + 10); A.paste(Image.open(P / f'stills/dal/{i * len(VYER) + j}.jpg').resize((B, Hh), Image.LANCZOS), (x, y))
        r.rectangle((x, y, x + r.textlength(namn, font=F) + 28, y + 50), fill=(255, 250, 240)); r.text((x + 14, y + 8), namn, font=F, fill=(40, 40, 40))
    A.save(ut / f'{n}.jpg', quality=88); print(ut / f'{n}.jpg')
