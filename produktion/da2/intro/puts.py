"""Finputsen av intro J (Sanna 26/12: "review design and polish look for improvement areas. light, contrast and such. aim for rich beautiful intro").
Ett enda ljus: en låg varm sol till höger. Kantljus och långa mjuka skuggor på dinorna, himmel och strand speglade i dammen, dis på de bortre kullarna,
djupare grönt närmast och lite lugnare kanter. Används av rikare.py j2 (bara ljus och kontrast, samma dalbild) och j3 (dalbilden omljussatt i Flow, kritmoln bakom titeln)."""
import cv2, numpy as np
W, H = 1920, 1080
SX, SY = -.8, .2                                   # slagskuggan: bildpunkter åt vänster och nedåt per bildpunkt höjd (solen lågt till höger, lite bakom)
VARM = np.array([150, 214, 255], np.float32) / 255   # solens färg (BGR)
SKUGG = np.array([.60, .72, .64], np.float32)        # skuggans ton på gräset, samma sorts sval grönviolett som kontaktskuggan i rikare.py
PERSIKA = np.array([205, 228, 252], np.float32)      # diset vid horisonten
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
mjuk = lambda m, s: cv2.GaussianBlur(np.asarray(m, np.float32), (0, 0), s)
steg = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
klocka = lambda cx, cy, rx, ry: np.exp(-((X - cx) / rx) ** 2 - ((Y - cy) / ry) ** 2)

def masker(dal, rok=None, flow=None):
    """himmel och vatten (0–1) och vattenlinjen per kolumn, ur dalbilden. flow: den omljussatta bilden (j3), där de bortre kullarna har himlens färg:
    himlen är då det som sitter ihop med överkanten utan att korsa en linje, och som också är himmel i den första dalbilden"""
    g = cv2.GaussianBlur(dal, (0, 0), 1.5).astype(np.uint8); hsv = cv2.cvtColor(g, cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    m = np.zeros((H + 2, W + 2), np.uint8); m[1:-1, 1:-1] = ~((v > 225) & ((h < 24) | (h > 140)) & (s < 130)); m[0, 1:-1] = 0   # himlen: ljus rosa till persika, sammanhängande från överkanten
    cv2.floodFill(np.zeros((H, W), np.uint8), m, (5, 5), 255, flags=4 | (255 << 8)); him = (m[1:-1, 1:-1] == 255).astype(np.uint8)
    if flow is not None:
        dal = flow; gf = cv2.GaussianBlur(flow, (0, 0), 1.2).astype(np.uint8); m = np.zeros((H + 2, W + 2), np.uint8)
        for x in range(5, W, 40): cv2.floodFill(gf, m, (x, 3), 0, (2,) * 3, (2,) * 3, flags=4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY)
        f = cv2.morphologyEx(cv2.morphologyEx(m[1:-1, 1:-1], cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) // 255
        him = f & cv2.dilate(him, np.ones((17, 17), np.uint8)); hsv = cv2.cvtColor(gf, cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    if rok is not None: him &= ~rok.astype(bool)
    vat = ((((h > 82) & (h < 135) & (s > 35)) | (flow is not None) & (Y > 905)) & (Y > 780)).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(vat); vat = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
    tat = cv2.morphologyEx(vat, cv2.MORPH_CLOSE, np.ones((61, 61), np.uint8))   # vassen står i vattnet: linjen dras bakom den
    yw = np.where(tat.any(0), tat.argmax(0), H).astype(np.float32); yw = cv2.blur(cv2.medianBlur(yw.reshape(1, -1), 5), (81, 1)).ravel()
    vat = cv2.morphologyEx(vat, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return dict(himmel=him, himmel_mjuk=mjuk(him, 2), mark=1 - mjuk(him, 2), vatten=mjuk(vat, 1.6), yw=yw)

def gradera(dal, M):
    """j2: djup och ljus i den färdiga dalbilden. Himlen rörs inte (den ska stämma med klippets himmel i lyftet)."""
    hsv = cv2.cvtColor(cv2.GaussianBlur(dal, (0, 0), 1).astype(np.uint8), cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    land = M['mark'] * (1 - M['vatten'])
    fjarr = mjuk((h > 56) & (h < 90) & (v > 150) & (Y < 660), 2.5) * land          # de blågröna kullarna längst bort
    b = dal + (PERSIKA - dal) * (fjarr * .34)[..., None]
    gron = mjuk((h > 30) & (h < 56) & (s > 70), 3) * land
    b = b + (PERSIKA - b) * (gron * .16 * steg((640 - Y) / 110))[..., None]       # mellankullarna: en aning dis längst bort
    n = (gron * steg((Y - 660) / 200))[..., None]                                  # stranden närmast: djupare och mättare
    gra = b.mean(2, keepdims=True); b = (gra + (b - gra) * (1 + .22 * n)) * (1 - .10 * n)
    pol = (klocka(1010, 700, 560, 250) * land)[..., None]; b = b * (1 + pol * np.array([.0, .045, .085], np.float32))   # en varm ljuspöl där dinorna går
    kant = ((klocka(120, 930, 430, 330) + klocka(1800, 560, 330, 330)) * M['mark'])[..., None]                       # vassen och berget lite lugnare, i svag sval skugga
    b = b * (1 - kant * np.array([.05, .085, .11], np.float32))
    gra = b.mean(2, keepdims=True); return b + (b - gra) * .07 * M['mark'][..., None]   # en aning mer färg i marken

def solsken(M, styrka=1.):
    """varmt sken i himlen lågt till höger. Läggs bakom marken och följer med den när kameran lyfts."""
    g = klocka(1700, 540, 760, 300) * np.clip((Y - 40) / 200, 0, 1) * M['himmel_mjuk']
    return (g * 46 * styrka)[..., None] * np.array([.10, .62, 1.], np.float32)

def himmel_utan_mark(dal, M):
    """dalbildens egen himmel fortsatt ner bakom marken (j3), så att himlen inte byter ton när kameran lyfts"""
    w = M['himmel'].astype(np.float32); rad = (dal * w[..., None]).sum(1) / np.maximum(w.sum(1), 1)[:, None]; n = int(np.nonzero(w.sum(1) > 300)[0].max()); rad[n:] = rad[n - 6:n].mean(0)
    fyll = np.repeat(cv2.GaussianBlur(rad[:, None], (1, 61), 0).reshape(H, 1, 3), W, 1); a = mjuk(cv2.erode(M['himmel'], np.ones((9, 9), np.uint8)), 4)[..., None]
    b = (cv2.GaussianBlur(dal * a, (0, 0), 28) + fyll * .03) / (mjuk(a, 28)[..., None] + .03)   # bara himlens stora toner, fortsatta in bakom marken: inget av markens kant följer med upp
    tex = dal[8:208] - cv2.GaussianBlur(dal[8:208], (0, 0), 25)                                                      # kritkornet ur himlens överkant, lagt i rader som i rikare.py
    for y in range(0, H, 200): n = min(200, H - y); b[y:y + n] += tex[:n] if (y // 200) % 2 == 0 else tex[::-1][:n]
    return b

def moln_ur(fil):
    """kritmolnen ur Flows himmelsbild (moln på slät rosa himmel): förmultiplicerat BGRA 0–1 i 1920 × 1080"""
    g = cv2.resize(cv2.imread(fil), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32); bak = np.median(g[:, 700:1220], axis=1)[:, None, :]; bak = cv2.GaussianBlur(np.repeat(bak, W, 1), (0, 0), 12)
    d = cv2.GaussianBlur(g - bak, (0, 0), 2); a = np.clip((d[..., 1] - 9) / 26, 0, 1)                                # molnen är ljusare och gulare än himlen: grönt skiljer mest
    n, lab, st, _ = cv2.connectedComponentsWithStats((a > .25).astype(np.uint8)); stora = np.isin(lab, 1 + np.nonzero(st[1:, 4] > 2500)[0]).astype(np.uint8)
    a = a * mjuk(cv2.dilate(stora, np.ones((25, 25), np.uint8)), 6); return np.dstack([g / 255 * a[..., None], a])

def kantljus(l, s):
    """figurens lager (BGRA 0–1, rakt alfa): varm kant mot solen, svag sval skugga på andra sidan. s = lagrets skala i bild."""
    a = l[..., 3]; d = 8 / s; hh, ww = a.shape; flytt = lambda dx, dy: cv2.warpAffine(a, np.array([[1, 0, dx], [0, 1, dy]], np.float32), (ww, hh))
    kant = mjuk(a * (1 - flytt(-d, .5 * d)), d * .3)[..., None] * a[..., None]
    skugga = mjuk(a * (1 - flytt(2.4 * d, -1.3 * d)), d * 1.1)[..., None] * a[..., None]
    f = l[..., :3] * (1 - .42 * skugga * (1 - SKUGG)); f = 1 - (1 - f) * (1 - kant * .8 * VARM); return np.dstack([f, a])

def slagskugga(b, alfa, yf, M, mork=.72):
    """lång mjuk skugga på marken, åt vänster och lite mot oss, ur figurens alfa i bild"""
    T = np.array([[1, -SX, SX * yf], [0, -SY, yf * (1 + SY)]], np.float32); m = mjuk(cv2.warpAffine(alfa, T, (W, H)), 5) * (1 - M['vatten']) * mork
    return b * (1 - m[..., None] * (1 - SKUGG))

def spegelkartor(M):
    """dammen speglar stranden närmast kanten och himlen längre ut: fasta kartor, så vattnet står still"""
    d = np.maximum(Y - M['yw'][None, :], 0); sy = M['yw'][None, :] - d * (1.25 + d / 105); sx = X + 3 * np.sin(Y / 9 + 3 * np.sin(X / 95)) * np.clip(d / 40, 0, 1)
    a = M['vatten'] * steg(d / 22) * (.46 - .12 * np.clip(d / 200, 0, 1))
    return sx.astype(np.float32), np.clip(sy, 0, H - 1).astype(np.float32), a[..., None]

def spegla(b, kartor, styrka=1.):
    sx, sy, a = kartor; r = cv2.GaussianBlur(cv2.remap(b, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT), (0, 0), sigmaX=5, sigmaY=13)
    return b + (r - b) * a * styrka

# ---- j4 (26/12): j3 putsad en gång till. Samma dalbild, samma komposition ----
LUM = np.array([.114, .587, .299], np.float32)

def dammkant(dal):
    """palmkronans spegling i dammens nederkant, avskuren av bildkanten: j3 målade över det mesta, här tas resten (mätt mot vattnet på båda sidor, inte mot radens median, som själv är mörk där)"""
    q = dal[1015:, 640:1240]; s = cv2.GaussianBlur(q, (0, 0), 2).sum(2); ref = np.minimum(np.median(s[:, :50], axis=1), np.median(s[:, -50:], axis=1))[:, None]
    fl = cv2.dilate((s < ref - 22).astype(np.uint8), np.ones((21, 21), np.uint8)); fl[:12] = 0; fl[:, :30] = 0; fl[:, -30:] = 0
    dal = dal.copy(); dal[1015:, 640:1240] = cv2.inpaint(q.astype(np.uint8), fl, 11, cv2.INPAINT_TELEA); return dal

def gradera4(b, M, dal):
    """varmare, ljusare sand vid grottan, klarare damm till höger (bergets spegling var mörk och grå) och lite mer kritkorn i hela marken på en gång: himlens eget korn, inte lagt per sak"""
    hsv = cv2.cvtColor(cv2.GaussianBlur(dal, (0, 0), 2).astype(np.uint8), cv2.COLOR_BGR2HSV); h, s, v = (hsv[..., i].astype(int) for i in range(3))
    land = M['mark'] * (1 - M['vatten'])
    sand = (mjuk((h > 6) & (h < 26) & (s > 45) & (v > 95), 4) * land * steg((X - 1330) / 120) * steg((Y - 690) / 40))[..., None]
    b = b * (1 + sand * np.array([.10, .17, .21], np.float32))
    ho = (M['vatten'] * steg((X - 1380) / 260) * steg((Y - 880) / 50))[..., None]                 # dammen till höger: ljusare och med lite av himlens rosa
    b = np.clip(b, 0, 255); b = b + (255 * (b / 255) ** .74 - b) * ho; b = b + (np.array([188, 172, 196], np.float32) - b) * ho * .22
    tex = dal[8:208] - cv2.GaussianBlur(dal[8:208], (0, 0), 25); k = np.zeros_like(b)
    for y in range(0, H, 200): n = min(200, H - y); k[y:y + n] = tex[:n] if (y // 200) % 2 == 0 else tex[::-1][:n]
    return b * (1 + (k[:, ::-1] @ LUM)[..., None] / 150 * 1.5 * M['mark'][..., None])   # bara ljusheten, annars blir det rosa strimmor i gräset

def markljus(b):
    """markens ljushet i stort (figurerna läser av den där de står) och ljusheten i solbelyst gräs på stranden"""
    g = cv2.GaussianBlur(b @ LUM, (0, 0), 9); return g, float(np.percentile(g[790:860, 520:1300], 80))

def i_markens_ljus(L, ljus, x, y, pxm):
    """figuren (förmultiplicerat lager i bild) tar lite av markens skugga där den står, och en svag skugga nedtill från gräset, så att den sitter i bilden. Fortfarande klart ljusare än marken."""
    g, sol = ljus; r = int(55 * pxm / 175); x0 = int(np.clip(x, r, W - r)); y0 = int(np.clip(y, 0, H - 16))
    s = float(np.clip((1 - g[y0 + 2:y0 + 14, x0 - r:x0 + r].mean() / sol) / .2, 0, 1))                # 0 i sol, 1 i palmens skugga
    ner = steg((Y - (y - .42 * pxm)) / (.42 * pxm))[..., None]                                          # nedersta delen: buk och ben
    ton = 1 - (s + .55 * ner * (1 - .5 * s)) * (1 - np.array([.84, .875, .90], np.float32))   # varm, mild skugga: gult blir inte olivgrönt
    return np.dstack([L[..., :3] * ton, L[..., 3]])

def spegla_figurer(b, lager, kartor, styrka=.9):
    """dinornas egen spegling i dammen, tydligare än strandens (samma fasta kartor)"""
    sx, sy, a = kartor; f = np.zeros((H, W, 4), np.float32)
    for L in lager: f = f * (1 - L[..., 3:]) + L
    r = cv2.GaussianBlur(cv2.remap(f, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT), (0, 0), sigmaX=4, sigmaY=9)
    return b + (r[..., :3] * 255 - b * r[..., 3:]) * a * styrka

def tre_moln(m):
    """tre moln i stället för fem, alla hela: det stora till vänster om titeln, ett litet uppe till vänster och ett nere till höger. Övre högra hörnet är flygödlans, och inget moln ligger bakom titeln eller i de nedersta 200 bildpunkterna."""
    n, lab, st, _ = cv2.connectedComponentsWithStats((m[..., 3] > .08).astype(np.uint8)); ut = np.zeros_like(m)
    def ta(cx, cy, till, skala=1., vand=False):   # molnet vars mitt ligger närmast (cx, cy), flyttat så att mitten hamnar i `till`
        i = 1 + int(np.argmin([np.hypot(x + w / 2 - cx, y + h / 2 - cy) if a > 2500 else 1e9 for x, y, w, h, a in st[1:]])); x, y, w, h, _ = st[i]
        bit = m[y:y + h, x:x + w] * cv2.dilate((lab[y:y + h, x:x + w] == i).astype(np.float32), np.ones((9, 9), np.uint8))[..., None]
        if vand: bit = bit[:, ::-1]
        bit = cv2.resize(bit, None, fx=skala, fy=skala, interpolation=cv2.INTER_AREA if skala < 1 else cv2.INTER_CUBIC); hh, ww = bit.shape[:2]; x0, y0 = int(till[0] - ww / 2), int(till[1] - hh / 2)
        assert x0 >= 0 and y0 >= 0 and x0 + ww <= W and y0 + hh <= 880, (x0, y0, ww, hh)
        ut[y0:y0 + hh, x0:x0 + ww] = np.maximum(ut[y0:y0 + hh, x0:x0 + ww], bit)
    ta(1640, 215, (265, 665), vand=True); ta(340, 210, (335, 205)); ta(1640, 800, (1625, 790), 1.2)
    return ut
