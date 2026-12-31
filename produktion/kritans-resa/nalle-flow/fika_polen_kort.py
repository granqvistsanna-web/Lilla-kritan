"""141: fikat utan raden om mjölken (Sanna 30/12: "just have nalle fika"). Fikans tider ligger i den delade fika/src/main.rs, så pausen kortas i stället i den färdiga bilden:
D sekunder klipps bort vid C, medan bussen står still, med en 0,4 s lång toning mellan två likadana lägen (nallens tabell går genom `spelad`). Rörelsen med muggen börjar tidigare och går FART gånger fortare.
python3 fika_polen_kort.py <in.mp4> <ut.mp4>          används av rendera-polen.sh; lagg-pa-polen.py och ljud/text-polen.py läser samma tal"""
import math,sys,subprocess
D=2.5; TONA=.4
def ratider(): return {a:float(b) for a,b in (r.split() for r in open('plattor/fika-polen-tider.txt'))}
_F=ratider(); C=math.ceil(_F['kul']*6)/6+1.          # på ett byte av brusbilden (6 per sekund)
K0=_F['kul']-.9; FART=8./(_F['ner0']-.1-D-K0); KLUNK=K0+3./FART          # muggklippet är 8 s, muggen når munnen efter 3 s
def spelad(t): return t if t<C+D/2 else t-D          # renderingens tid → filmens tid
def tider():
    """fikans tider i den kortade filmen"""
    F={a:b-D if b>=C+D else b for a,b in _F.items()}; F['klunk']=KLUNK; F['mums']=KLUNK+3.3/FART; del F['dricker']; return F
if __name__=='__main__':
    n=lambda a:round(a*30)
    subprocess.run(['ffmpeg','-v','error','-y','-i',sys.argv[1],'-filter_complex',f"[0:v]split[a][b];[a]trim=end_frame={n(C+TONA)},setpts=PTS-STARTPTS,fps=30[a1];[b]trim=start_frame={n(C+D)},setpts=PTS-STARTPTS,fps=30[b1];[a1][b1]xfade=transition=fade:duration={TONA}:offset={C:.5f}[v]",'-map','[v]','-c:v','libx264','-preset','medium','-crf','14','-pix_fmt','yuv420p',sys.argv[2]],check=True)
