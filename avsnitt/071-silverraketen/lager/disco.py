# 071 Silversången: silverdiscots rum (08a–08l). 013:s disco-rod.png (Röda sångens disco) färgas om till silver, så att rummet har
# samma komposition: platt vägg med små stjärnor och prickar, golvkanten på y 688, rutigt golv i svagt perspektiv (Sanna 2026-12-02:
# "more similar to red disco style composition and styling"). Mörk kobolt (D4) blev för mörkt; nu silver med kobolt i hörnen (se nedan).
# Kornet och stjärnorna tas ur 013:s bild (grönkanalen bär detaljerna, rött är nästan konstant). Ut: lager/disco-silver.jpg
#   python3 avsnitt/071-silverraketen/lager/disco.py
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[2]
src = np.asarray(Image.open(ROT / 'avsnitt/013-rod-brandbil/storyboard-v2/disco-rod.png').convert('RGB'), float)
H, W = src.shape[:2]
VK = 688                                        # golvkanten (samma som 013)
G = src[..., 1]
img = np.zeros((H, W, 3))

# Silver igen (Sanna 2026-12-02: "can disco bg be more silver"): väggen i kallt silver (#C9D0D8 / #AEB7C2 / #8E98A6) med lodräta
# blänkstrimmor som i metall, golvet rutigt i ljust och mörkare silver med en blank glans, kobolt bara i de mörkaste hörnen och i listen.
LJ, MI, MO = np.array([201, 208, 216]), np.array([174, 183, 194]), np.array([142, 152, 166])   # #C9D0D8 #AEB7C2 #8E98A6
KOB = np.array([34, 53, 126])                                    # djup kobolt (#22357E), bara i hörnen
VIT = np.array([250, 252, 255])
xx = np.arange(W)[None, :].astype(float); yy = np.arange(VK)[:, None].astype(float)
# väggen: mellansilver, ljusare mot mitten och upptill, lodräta blänk (breda mjuka ljusa band, smala mörka) som i en metallvägg
ljus = 0.55 + 0.35 * (1 - ((xx - 960) / 960) ** 2) - 0.12 * (yy / VK)
blank = 0 * xx   # inga lodräta blänkstrimmor: de såg ut som gardiner (Sanna 2026-12-02: "polish disco room, look at red and pink song and copy but make it silver"); väggen platt som 013:s
k = np.clip(ljus + blank, 0, 1)[..., None]
vagg = np.where(k > 0.5, MI + (LJ - MI) * (k - 0.5) * 2, MO + (MI - MO) * k * 2)
v = np.clip((G[:VK] - 100) / 120, -0.3, 1)[..., None]           # stjärnorna och kornet ur 013
img[:VK] = np.where(v >= 0, vagg + (VIT - vagg) * v, vagg * (1 + 0.4 * v))
# golvet: rutor i ljust och mörkare silver ur 013:s rutform, blank glans under kulan
g = G[VK:]
# rena rutor (Sanna 2026-12-02 "polish disco room"): rutigt golv ritat geometriskt i 013:s svaga perspektiv (radgränserna och rutbredden
# mätta ur disco-rod.png), utan 013:s reflexfläckar; bara ett fint korn ovanpå. Översampling 3× för mjuka kanter.
RADER = np.array([688, 724, 778, 856, 972, 1150], float)
ss = 3; yv, xv = np.mgrid[0:(H - VK) * ss, 0:W * ss].astype(float) / ss; yv += VK
t = (yv - VK) / (H - VK); bredd = 228 + 26 * t
kol = np.floor((xv - 960) / bredd + 0.5).astype(int); rad = np.searchsorted(RADER, yv, side='right')
f = ((kol + rad) % 2).astype(float).reshape(H - VK, ss, W, ss).mean((1, 3))[..., None]
korn = np.random.default_rng(4).normal(0, 3.5, (H - VK, W, 1))
golv = MO * 1.04 + (LJ - MO * 1.04) * f + korn   # lite mjukare kontrast än förut, som 013
y = np.arange(VK, H)[:, None].astype(float)
golv += (34 * np.exp(-((xx - 960) / 300) ** 2) * np.exp(-((y - VK) / 220)))[..., None]
st = 0 * golv[..., :1]
img[VK:] = golv + (VIT - golv) * st
# kobolt i de mörkaste hörnen (så att kulan och figurerna står ut), mjukt
YY = np.arange(H)[:, None].astype(float)
hörn = np.clip(((xx - 960) / 960) ** 2 * 0.8 + ((YY - 540) / 540) ** 2 * 0.5 - 0.45, 0, 1)[..., None] ** 1.3
img = img + (KOB - img) * 0.75 * hörn
img[VK - 2:VK + 4] = np.array([46, 66, 128])                     # listen i kobolt
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(HAR / 'disco-silver.jpg', quality=92)
print(HAR / 'disco-silver.jpg')
