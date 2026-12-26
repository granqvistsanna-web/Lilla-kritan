#!/usr/bin/env python3
"""Byter ut korta bitar i färdiga bokshorts efter att kameran rättats (hoppet på glidningens första ruta, 2026-12-26). Kör från repots rot.
  python3 produktion/youtube/shorts/sprak/foga-hopp.py bitar.json [ID-SPRÅK …]     bitar: {"075-2-de": [[f0, f1], …]} rutor i filmen, från mat-kamera.mjs --lagen före och efter
Bitarna renderas (en renderplats) med fyra rutors marginal; marginalen jämförs med den gamla filmen, så att skarven bevisligen passar. Ljudet kopieras. Den gamla filmen läggs i aldre/."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent)); B = json.loads(Path(sys.argv[1]).read_text()); valda = sys.argv[2:]; sys.argv = sys.argv[:1]
import gor
K = gor.las_klipp(); P = json.loads(gor.PLAN.read_text()); os.environ['LK_KODA'] = '1'; M = 4
kor = lambda *k, **o: subprocess.run([str(x) for x in k], capture_output=True, text=True, **o)
for n, bitar in B.items():
    if valda and n not in valda: continue
    kid, l = n.rsplit('-', 1); k = K[kid]; a = k['a'] if l == 'sv' else P[n]['a']; n0 = round(a * 30) + int(os.environ.get('RUTA', 0))   # RUTA=1: filmer från render.mjs, som rundar x,5 uppåt
    film = gor.utfil(k, l) if l != 'sv' else next(Path().glob(f"avsnitt/{k['avs']}-*/shorts")) / f"{k['namn']}.mp4"
    D = gor.spegel(k, l); T = D.parent / 'bitar'; T.mkdir(exist_ok=True); tot = gor.antal(film); fil = []
    for i, (f0, f1) in enumerate(bitar):
        m0, m1 = max(0, f0 - M), min(tot, f1 + 1 + M); ut = T / f'{i}.mp4'; ut.unlink(missing_ok=True)
        for forsok in range(5):   # 9 = webbläsaren kraschade: bitarna är korta, ta om hela
            p = kor('bash', 'verktyg/rendera-plats.sh', 'node', gor.HAR / 'render-bok.mjs', D, *([f'--{l}'] if l != 'sv' else []), '--fraga', 'short', '--fran', repr((n0 + m0) / 30), '--till', repr((n0 + m1) / 30), '--ut', ut)
            if p.returncode == 0 and gor.antal(ut) == m1 - m0: break
        else: sys.exit(f'{n} bit {i} FÖLL: {p.stderr[-400:]}')
        fil.append((ut, m0, f0, f1, m1))
    sv = json.loads(kor('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=color_range,color_space', '-of', 'json', film).stdout)['streams'][0]
    bas = 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,' if sv.get('color_range') == 'pc' else ''
    ny = film.with_name(f'.{film.stem}-ny.mp4'); g = f'[0:v]{bas}format=yuv420p,setpts=N/30/TB[v0]'; psnr = []
    for i, (ut, m0, f0, f1, m1) in enumerate(fil, 1):
        g += f";[{i}:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setpts=(N+{m0})/30/TB[b{i}];[v{i-1}][b{i}]overlay=enable='between(n,{f0},{f1})':eof_action=pass:format=yuv420[v{i}]"
        # marginalen: samma rutor i gamla filmen
        r = kor('nice', 'ffmpeg', '-nostdin', '-hide_banner', '-i', film, '-i', ut, '-filter_complex', f"[0:v]{bas}format=yuv420p,trim=start_frame={m0}:end_frame={m1},setpts=N/30/TB[x];[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setpts=N/30/TB[y];[x][y]psnr=stats_file=-", '-f', 'null', '-')
        v = [float(x) if x != 'inf' else 99 for x in re.findall(r'psnr_avg:(\S+)', r.stdout)]; psnr.append((min(v[:f0 - m0] or [99]), min(v[len(v) - (m1 - f1 - 1):] or [99])))
    p = kor('nice', 'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', film, *sum((['-i', u[0]] for u in fil), []), '-filter_complex', g, '-map', f'[v{len(fil)}]', '-map', '0:a', '-c:a', 'copy', '-frames:v', tot, '-threads', '3',
            '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-r', '30', '-movflags', '+faststart', ny)
    if p.returncode or gor.antal(ny) != tot: ny.unlink(missing_ok=True); sys.exit(f'{n} HOPSÄTTNINGEN FÖLL: {p.stderr[-400:]}')
    dalig = min(min(x) for x in psnr) < 28
    if dalig: ny.replace(T / 'dalig.mp4'); print(n, 'SKARVEN PASSAR INTE', psnr, 'filmen orörd', flush=True); continue
    (film.parent / 'aldre').mkdir(exist_ok=True); shutil.copy2(film, film.parent / 'aldre' / film.name); ny.replace(film); shutil.rmtree(T); print('BYTT', n, film, bitar, 'skarv dB', psnr, flush=True)
