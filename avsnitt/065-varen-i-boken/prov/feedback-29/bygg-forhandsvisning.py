"""Sätt ihop feedbackprovet med oförändrad bild före 3:44 och nyrenderat slut.

Kör efter render.mjs --snabb --fran 224 --ut <denna mapp>/slutet-nytt-stumt.mp4.
Den godkända slutrenderingen görs senare med ordinarie renderare och satt-ihop.sh.
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[3]
AVS = ROT / 'avsnitt/065-varen-i-boken'
SCEN = AVS / 'scener/boken'
PREN = ROT / 'produktion/youtube/prenumerera'


def run(*args):
    subprocess.run([str(a) for a in args], cwd=ROT, check=True)


def ff(*args):
    run('ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args)


def langd(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries',
                                         'format=duration', '-of', 'csv=p=0', str(f)]))


# Förhandsvisningens ljud räknas från samma rader som den nya bilden. Behåll
# originalscenens wav tillsammans med originalfilmen tills full rendering är godkänd.
wav = SCEN / 'boken-effekter.wav'
backup = HAR / 'boken-effekter-fore.wav'
if not (HAR / 'boken-effekter-nytt.wav').exists():
    shutil.copy2(wav, backup)
    try:
        run('node', AVS / 'scener/render.mjs', SCEN, '--snabb', '--bara-ljud')
        shutil.copy2(wav, HAR / 'boken-effekter-nytt.wav')
    finally:
        shutil.copy2(backup, wav)

v = ['-vf', 'scale=960:540:out_range=tv,fps=15', '-color_range', 'tv',
     '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-an']
if not (HAR / '01-fore.mp4').exists():
    ff('-i', HAR / '065-fore.mp4', '-t', '224', *v, HAR / '01-fore.mp4')
if not (HAR / '03-prenumerera.mp4').exists():
    ff('-i', PREN / 'prenumerera.mp4', *v, HAR / '03-prenumerera.mp4')
if '--forbered' in sys.argv:
    sys.exit(0)
ff('-i', HAR / 'slutet-nytt-stumt.mp4', *v, HAR / '02-slut.mp4')
(HAR / 'bildlista.txt').write_text("file '01-fore.mp4'\nfile '02-slut.mp4'\nfile '03-prenumerera.mp4'\n")
ff('-f', 'concat', '-safe', '0', '-i', HAR / 'bildlista.txt', '-c', 'copy', HAR / 'bild.mp4')
sc = 224 + langd(HAR / '02-slut.mp4')
tot = langd(HAR / 'bild.mp4')
ff('-i', HAR / 'boken-effekter-nytt.wav', '-i', PREN / 'prenumerera-effekter.wav',
   '-filter_complex', f'[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB[e];'
   f'[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay={round(sc*1000)}:all=1[p];'
   f'[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:{tot}[a]',
   '-map', '[a]', '-c:a', 'pcm_s24le', HAR / 'mix.wav')
stats = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(HAR / 'mix.wav'),
                        '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',
                        '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr
m, _ = json.JSONDecoder().raw_decode(stats[stats.rindex('{'):])
norm = ('loudnorm=I=-14:TP=-1.5:LRA=11:'
        f'measured_I={m["input_i"]}:measured_TP={m["input_tp"]}:'
        f'measured_LRA={m["input_lra"]}:measured_thresh={m["input_thresh"]}:'
        f'offset={m["target_offset"]}:linear=true,aresample=48000,alimiter=limit=0.76:level=false')
ff('-i', HAR / 'bild.mp4', '-i', HAR / 'mix.wav', '-filter_complex', f'[1:a]{norm}[a]',
   '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
   '-movflags', '+faststart', HAR / '065-forhandsvisning.mp4')
print(f'Förhandsvisning: {tot:.2f} s; scen: {sc:.2f} s', flush=True)
