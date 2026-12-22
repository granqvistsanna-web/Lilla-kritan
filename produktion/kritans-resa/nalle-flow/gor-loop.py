"""Spelar en bit av ett klipp framåt och sedan baklänges: första och sista bilden möts utan hopp.
python3 gor-loop.py in.mp4 första sista ut.mp4 (bildnummer)"""
import subprocess,sys
i,a,b,u=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
f=f'[0:v]trim=start_frame={a}:end_frame={b+1},setpts=PTS-STARTPTS,split[x][y];[y]reverse,setpts=PTS-STARTPTS,trim=start_frame=1:end_frame={b-a},setpts=PTS-STARTPTS[r];[x][r]concat=n=2:v=1[v]'
subprocess.run(['ffmpeg','-v','error','-y','-i',i,'-filter_complex',f,'-map','[v]','-an','-r','24','-c:v','libx264','-crf','12','-pix_fmt','yuv420p',u],check=True)
