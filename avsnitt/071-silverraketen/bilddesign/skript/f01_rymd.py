import sys; sys.path.insert(0,'skript'); from rymd import *
for t in ['139.4','76.0']:
    a=load(f'ram/{t}.jpg'); A=rymd(a,'A'); B=rymd(a,'B')
    print(t, 'före %.0f A %.0f B %.0f'%(satmeasure(a),satmeasure(A),satmeasure(B)))
    globals()['r'+t.replace('.','')]=(a,A,B)
a,A,B=r1394; a2,A2,B2=r760
sheet([(a,'Före 2:19 (09c)','#11102f till #281e54, en sorts stjärnor'),(A,'A: mörk men rik','#121548 till #2a2a86, nebulosor, planeter, 3 storlekar'),
       (B,'B: lyft kobolt','#1f3aa0 till #4373d8 (som 012)'),(A2,'A i 1:16 (06b)','samma rymd, månen vid raketen')],'01-fore-efter.jpg',2,
      '01 Rymden: mörk men rik (A) eller lyft (B)')
