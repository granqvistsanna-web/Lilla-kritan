"""091: leksakstelefonen som kritan ritar till hunden (media/telefon.png, 360 x 600). Ritad i kod tills Flow-bilden finns
(Flow hade nått sin gräns 2026-12-18). Strecken kritan ritar ligger i src/drom.rs (TEL_DRAG) i samma px."""
from PIL import Image, ImageDraw, ImageFilter
S = 4; W, H = 360, 600
def lager(): return Image.new('RGBA', (W * S, H * S), (0, 0, 0, 0))
def rr(d, box, r, **kw): d.rounded_rectangle([c * S for c in box], r * S, **kw)
def el(d, cx, cy, r, **kw): d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], **kw)
# formen (kropp + antenn + knopp) och den vita papperskanten runt den
form = lager(); d = ImageDraw.Draw(form)
rr(d, (70, 112, 290, 560), 48, fill=(255, 255, 255, 255)); rr(d, (198, 44, 234, 150), 16, fill=(255, 255, 255, 255)); el(d, 216, 42, 24, fill=(255, 255, 255, 255))
a = form.getchannel('A')
kant = a.filter(ImageFilter.GaussianBlur(9 * S)).point(lambda v: 255 if v > 26 else 0).filter(ImageFilter.GaussianBlur(1.2 * S)).point(lambda v: 255 if v > 110 else 0).filter(ImageFilter.GaussianBlur(0.6 * S))
ut = Image.new('RGBA', form.size, (255, 253, 246, 0)); ut.putalpha(kant)
b = lager(); d = ImageDraw.Draw(b)
rr(d, (198, 44, 234, 150), 16, fill='#B93E32'); el(d, 216, 42, 24, fill='#F5C33B'); el(d, 209, 35, 8, fill='#FFE38A')
rr(d, (70, 112, 290, 560), 48, fill='#C94436'); rr(d, (77, 119, 283, 553), 42, fill='#E9584A')
rr(d, (88, 128, 150, 142), 7, fill='#F28B7D')                                   # glans uppe till vänster
rr(d, (98, 152, 262, 272), 20, fill='#9CCBDD'); rr(d, (104, 158, 256, 266), 15, fill='#D4EEF6'); rr(d, (116, 170, 190, 182), 6, fill='#FFFFFF')
for i, (cx, cy) in enumerate([(135, 334), (225, 334), (135, 414), (225, 414), (135, 494), (225, 494)]):
    f, m = [('#F7C948', '#D9A21F'), ('#FFFDF6', '#D8CDB8'), ('#8FD3E8', '#5FAFC8')][i % 3]
    el(d, cx, cy + 3, 31, fill=m); el(d, cx, cy, 29, fill=f); el(d, cx - 9, cy - 10, 7, fill=(255, 255, 255, 150))
ut.alpha_composite(b)
ut = ut.resize((W, H), Image.LANCZOS); ut.save('media/telefon.png'); print(ut.size)
