import sys; sys.path.insert(0,'skript'); from mk import *
rows=[('Kullen och hemma',[('#4fb0e8','himmel'),('#9edcf5','himmel nere'),('#3f9a45','kulle'),('#7fd36f','kullens kant'),('#2f8a3c','träd'),('#7a5a33','stam')]),
 ('Cockpit',[('#3fb8a8','vägg A'),('#2a9d90','vägg A mörk'),('#f4c95a','vägg B'),('#b7c0cc','panel'),('#d3d8e5','panelkant'),('#ffd23f','lampor')]),
 ('Raketen',[('#7d86a6','skuggsida'),('#c9cfdb','kropp'),('#ffffff','glansrand'),('#6f8fe0','blå reflex'),('#f3d9a6','varm kant'),('#dde2ec','fönster')]),
 ('Remsan',[('#9edcf5',''),('#6cc4ee',''),('#3f97e0',''),('#1f5fd1','kobolt'),('#2a2a86','indigo'),('#121548','rymd')]),
 ('Rymden A (mörk)',[('#121548','topp'),('#1d2170','mitt'),('#2a2a86','botten'),('#5a2f9a','nebulosa'),('#1f62b0','nebulosa'),('#f07a5a','planet')]),
 ('Rymden B (lyft)',[('#1f3aa0','topp'),('#2f57c4','mitt'),('#4373d8','botten'),('#5a48c8','nebulosa'),('#2a86d0','nebulosa'),('#ffde82','varm stjärna')]),
 ('Månytan',[('#9c92c8','mark'),('#6f63a6','krater'),('#b9b0de','ljus kant'),('#f07a5a','filt'),('#1c2a7a','ask'),('#3a55c4','askens ljus')]),
 ('Stjärnraden',[('#e8ecf6','tänd'),('#7c74c4','släckt'),('#a59fe0','släckt ljus'),('#ffffff','streckad kant'),('#f6c945','gnista'),('#121548','rymd')]),
 ('Discot',[('#140f45','vägg topp'),('#2a2280','vägg'),('#25308f','golv kobolt'),('#d3d8ea','golv silver'),('#e1e8ff','ljusfläckar'),('#ffffff','käglor 15 %')]),
]
sw=230; rh=118; S=Image.new('RGB',(330+6*sw,60+len(rows)*rh),(250,248,242)); d=ImageDraw.Draw(S)
f=ImageFont.truetype(FONT,30); fs=ImageFont.truetype(FONT,22)
d.text((20,14),'071 Silversången – föreslagen palett (bilddesign 2026-12-02)',font=f,fill=(20,20,30))
for i,(name,cs) in enumerate(rows):
    y0=60+i*rh; d.text((20,y0+40),name,font=f,fill=(20,20,30))
    for k,(h,t) in enumerate(cs):
        x0=330+k*sw; c=tuple(hexc(h).astype(int)); d.rounded_rectangle([x0,y0+6,x0+sw-14,y0+72],10,fill=c,outline=(200,200,200))
        d.text((x0+4,y0+78),f'{h} {t}',font=fs,fill=(20,20,30))
S.save('palett.jpg',quality=90)
