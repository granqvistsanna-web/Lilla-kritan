# före (ur filmen) överst, efter (provbiten) under, 960x1080, med etikett
import subprocess; from PIL import Image,ImageDraw,ImageFont
S='/Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076/';F='/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/film/avsnitt-076.mp4'
ft=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',30); L=[]
for n,(a,b,fil,namn) in enumerate([(7.5,13.5,'f1b','1  Stallet ritas'),(280.4,287.8,'f2b','2  Katterna kommer'),(149.5,152.5,'f3','3  Efter tittuten'),(288,294,'f5b','4  Alla djuren')]):
    im=Image.new('RGBA',(960,1080),(0,0,0,0));d=ImageDraw.Draw(im)
    for y,t in ((0,namn+': FÖRE'),(540,namn+': EFTER')): d.rectangle((0,y,d.textlength(t,ft)+24,y+46),fill=(0,0,0,255)); d.text((12,y+5),t,font=ft,fill='white')
    d.rectangle((0,537,960,542),fill='white'); im.save(f'{S}z/et{n}.png'); u=f'{S}z/kl{n}.mp4'
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(a),'-t',str(b-a),'-i',F,'-i',f'{S}p/{fil}.mp4','-i',f'{S}z/et{n}.png','-filter_complex','[0:v]scale=960:540:in_color_matrix=bt601:out_color_matrix=bt709,setsar=1,setpts=PTS-STARTPTS[a];[1:v]scale=960:540,setsar=1,fps=30,setpts=PTS-STARTPTS[b];[a][b]vstack=shortest=1[c];[c][2:v]overlay,format=yuv420p,tpad=stop_mode=clone:stop_duration=0.7[v]','-map','[v]','-map','0:a','-af','apad','-shortest','-r','30','-c:v','libx264','-crf','18','-colorspace','bt709','-c:a','aac','-ar','48000',u],check=True); L.append(u)
open(S+'z/kl.txt','w').write(''.join(f"file '{u}'\n" for u in L))
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',S+'z/kl.txt','-c','copy',S+'z/forslag.mp4'],check=True)
