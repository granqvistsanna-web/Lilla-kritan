# Taxen

**Art:** tax · **Favoritsak:** vaxkritan · **Status:** 🟡 Riggad 2026-12-22, väntar på Sannas godkännande. Med i Kritans ABC X.

Heter alltid bara **"taxen"** i det som sägs och sjungs. *Taxen* är också filnamnet.

## Utseende
- Form: en liten knubbig tax **från sidan, vänd åt höger**: lång korvformad kropp, fyra korta ben, runt huvud med kort nos, ett långt hängöra och en smal svans som pekar uppåt bakåt.
- Färger: varmt kastanjebrun (`#A0612F`), ljusare nos och bröst (`#D9A066`), mörkbrun nosspets.
- Kännetecken: den långa kroppen och hängörat.

## Personlighet
- Nyfiken och ivrig, vill göra det kritan gör. Viftar på svansen när den är glad.

## Röst och repliker
- Röst: ingen, taxen svarar med svansen, örat, huvudet och ett litet mjukt *vov*.

## Cut out-delar
Riggad med `lk-figur`, `premium/uttryck.html` (ark med uttryck, `?ark=poser`, `?rorelse=…`, `?film=1`):
- **En bild i ett nät:** `cut/taxen-hel.png` är hela den valda bilden utan örat (`skript/hel.py`, vit kant 11 px). Den ritas på en canvas genom ett nät: huvudet böjs i halsen, svansen i roten, benen i höften i diagonala par, och framkroppen kan sjunka så att nosen når golvet. Inga skarvar, och i vila är den exakt den valda bilden. De äldre lösa delarna i `cut/` används inte.
- **Örat** (`cut/taxen-ora.png`, kanten `taxen-ora-kant.png` bakom kroppen) hänger i huvudet vid (672, 296) och släpar efter.
- **Ansiktet i kod:** ögat (806, 322), kinden (758, 392), munnen längs nosen vid (905, 420).
- **Inga armar:** den vinkar aldrig och håller aldrig i något. `ROR.vifta` (svansen) ersätter vinkningen, `nosPose(k, knuff)` knuffar något med nosen.
- `FOTTER` 812, ca 955 px lång i 1024-rutan.
- **Vänder sig aldrig:** allt den tittar på ska stå till höger om den.

```delar
body with head, ear, tail, four legs, eyes closed, mouth open
```

**Bild (2026-12-06, Google Flow, Nano Banana, 0 krediter, gjord av Claude):** fyra tagningar i `assets/karaktarer/taxen/original/`, nr 2 vald av Claude på Sannas uppdrag (*"Take your picks"*).

## Prompt
Figurens fasta beskrivning på engelska. Ändra den inte när figuren väl har ett referensark.

```prompt
Images 1 and 2 are STYLE references only: copy their drawing technique exactly (flat, even wax-crayon and oil-pastel fill with fine speckled paper grain and soft mottled crayon strokes, only a faint slightly darker crayon edge, no dark outline, no smooth digital shading, clean white sticker border), not their subjects. Draw ONE friendly little dachshund dog standing on its four short legs, seen exactly from the side, FACING RIGHT, very simple and childish like a toddler picture-book drawing: a long, soft, sausage-shaped body in warm chestnut brown (#A0612F), a slightly lighter tan muzzle and chest (#D9A066), a round head with a short rounded snout and a small dark brown nose at the tip, ONE big long floppy ear hanging down from the head, four very short stubby legs with rounded paws, all four clearly separate from each other, and a thin tail pointing up and back. Chubby, round and gentle, about twice as long as it is tall. NO eyes, no mouth, no face details (the face is drawn in code), no collar, no clothes, no text, no 3D, no shine. A thick, clean, even white sticker border all around. Centered, plain pure solid white background, no shadow.
```
