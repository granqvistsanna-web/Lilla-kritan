# antal rutor per bit mot förväntat
while read n a b; do python3 -c "
import subprocess,sys
w=round($b*30)-round($a*30); r=subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0','/Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/080/bit/$n.mp4'],capture_output=True,text=True).stdout.strip().strip(',')
print('$n',r,'av',w,'OK' if r==str(w) else 'FEL')"; done < /Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/080/bitar.txt
