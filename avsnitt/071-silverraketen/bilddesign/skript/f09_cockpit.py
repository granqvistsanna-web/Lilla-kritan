import sys; sys.path.insert(0,'skript'); from mk import *
a=load('ram/31.8.jpg'); l=lum(a)
wall=key(a,'#98a2b0',12,8); wall=big_comp(wall,50000); wall=blur(wall,.8)
def v(col,col2):
    f=crayon_field(vgrad([(0,col),(1,col2)]),41,8)
    return replace_bg(a,wall,f,keep_grain=.3)
A=v('#3fb8a8','#2a9d90'); B=v('#f4c95a','#e8b33f')
# panelen lite mörkare silver i B så att den skiljer sig från väggen? låt vara
print('%.0f %.0f %.0f'%(satmeasure(a),satmeasure(A),satmeasure(B)))
sheet([(a,'Före 0:32 (03d) halvnära','vägg #98a2b0, panel #b7c0cc/#d3d8e5: grått på grått'),(A,'A: turkos vägg (dammens färg)','#3fb8a8 till #2a9d90, panelen silver'),
       (B,'B: varm smörgul vägg','#f4c95a till #e8b33f')],'09-fore-efter.jpg',2,'09 Cockpit: färgad vägg, silver bara på panelen')
