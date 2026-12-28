#!/usr/bin/env python3
"""De svenska stående 080-shortsen ur den rättade scenen (Sanna 2026-12-27). Bilden renderas ny, ljudet kopieras orört ur den gamla shorten.
  python3 produktion/youtube/shorts/sprak/sv-080.py 1|2      -> shorts/<namn>-ny.mp4 (skriver aldrig genom iCloud-länken)"""
import subprocess, sys; sys.dont_write_bytecode = True
import gor
k = gor.las_klipp()[f'080-{sys.argv[1]}']; D = gor.spegel(k, 'sv'); S = gor.scen('080').parent.parent / 'shorts'
gammal, ut = S / f"{k['namn']}.mp4", S / f"{k['namn']}-ny.mp4"; bild, halv = S / f".{ut.stem}-bild.mp4", S / f".{ut.stem}-halv.mp4"; n = round((k['b'] - k['a']) * 30); u = round(n / 30 - 0.3, 2)
subprocess.run(['bash', 'verktyg/rendera-plats.sh', 'python3', str(gor.HAR / 'gor.py'), 'bok', str(D), 'sv', str(k['a']), str(k['b']), str(bild)], check=True)
subprocess.run(['nice', '-n', '10', 'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', bild, '-i', gammal, '-filter_complex', f'[0:v]fade=in:st=0:d=0.3,fade=out:st={u}:d=0.3,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]',
    '-map', '[v]', '-map', '1:a', '-c:a', 'copy', '-threads', '3', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-r', '30', '-movflags', '+faststart', '-f', 'mp4', halv], check=True)
assert gor.antal(halv) == n == gor.antal(gammal), (gor.antal(halv), n, gor.antal(gammal))
halv.replace(ut); bild.unlink(); print('KLAR', ut, n, 'rutor')
