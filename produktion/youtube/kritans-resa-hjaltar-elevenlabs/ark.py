#!/usr/bin/env python3
"""alla-fyra.jpg: de fyra miniatyrerna stort och i mobilstorlek."""
import glob, os
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
o = Image.new('RGB', (2020, 1260), 'white')
for k, n in enumerate((104, 106, 107, 108)):
    i = Image.open(glob.glob(f'avsnitt/{n}-*/thumbnail/elevenlabs/miniatyr-strimma.png')[0]).convert('RGB')
    o.paste(i.resize((1000, 563)), (1020 * (k % 2), 583 * (k // 2))); o.paste(i.resize((168, 95), Image.LANCZOS), (190 * k, 1160))
o.save('produktion/youtube/kritans-resa-hjaltar-elevenlabs/alla-fyra.jpg', quality=92)
