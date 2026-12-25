#!/bin/bash
# Stillbildsproven: en png per prov i ../rorelser/prov/ och kontaktarket ../rorelser/stillbildsprov.jpg
cd "$(dirname "$0")" && export PATH="$HOME/.cargo/bin:$PATH"; UT=../rorelser/prov; mkdir -p $UT
bash ../../../verktyg/rendera-plats.sh cargo run --release -- frame 0,1,2,3,4,5,6,7,8,9,10,11 -o $UT || exit 1
python3 - $UT <<'P'
import sys; from PIL import Image
u=sys.argv[1]; a=Image.new('RGB',(3*960+40,4*540+50),'#cfc8b8')
for i in range(12): a.paste(Image.open(f'{u}/{i}.png').convert('RGB').resize((960,540)),(10+i%3*970,10+i//3*550))
a.save(f'{u}/../stillbildsprov.jpg',quality=90)
P
