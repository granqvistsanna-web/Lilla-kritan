#!/bin/bash
# Väggfärgerna på sex av de godkända stillbilderna → ../rorelser/vaggfarger.jpg (A, B, C)
cd "$(dirname "$0")" && export PATH="$HOME/.cargo/bin:$PATH"; UT=${UT:-/tmp/118-vagg}; mkdir -p $UT
R=$(python3 -c "print(','.join(str(13*f+n) for f in (1,2,3) for n in (2,4,7,8,9,10,12)))")
bash ../../../verktyg/rendera-plats.sh cargo run --release -- frame $R -o $UT || exit 1
python3 - $UT <<'P'
import sys; from PIL import Image, ImageDraw, ImageFont
u=sys.argv[1]; F=ImageFont.truetype('media/fredoka-600.ttf',40) if __import__('os').path.exists('media/fredoka-600.ttf') else ImageFont.truetype('../../../produktion/youtube/sang-intro-v2/fframes/media/fredoka-600.ttf',40)
w,h=800,450; a=Image.new('RGB',(3*w+20,3*(2*h+80)),'white'); d=ImageDraw.Draw(a)
for f,namn in enumerate(('A  Teal (som 117)','B  Plommon','C  Grön')):
    y=f*(2*h+80); d.text((14,y+14),namn,fill='#333',font=F)
    for i,n in enumerate((2,4,7,8,9,10)): a.paste(Image.open(f'{u}/{13*(f+1)+n}.png').convert('RGB').resize((w,h),Image.LANCZOS),(i%3*(w+10),y+70+i//3*(h+5)))
a.save('../rorelser/vaggfarger.jpg',quality=90)
P
