# Alma

**Art:** alpacka · **Favoritsak:** – · **Status:** ✅ Rigg godkänd av Sanna 2026-12-02 (kortare öron, små tänder; sovbild saknas än)

Ersätter ankan i Ljudjakten A (Sanna 2026-11-16: näbben gillades inte). I det som sägs heter hon alltid *alpackan*, aldrig Alma.

## Utseende
- Form: ett mjukt ägg som apan och lammet, med ullig bubblig kant runt hela kroppen och en ulltofs på huvudet.
- Färger: varm gräddvit kropp, ljusare tofs och nosfläck, rosa i öronen och på kinderna, ljusbruna klövar, mörkbrun nos.
- Kännetecken: två små vita framtänder under leendet, långa raka öron, ullig kant med lockiga kritstreck på magen.

## Personlighet
- Glad och lite busig, fnissar gärna. Kommer med korgen med frukt.

## Röst och repliker
- Röst: ingen, bara ljud.
- Ljud: ett mjukt "mmm" (alpackor nynnar). Platshållare: `assets/ljud/effekter/mmm/`.

## Cut out-delar
v2-riggen ligger i `assets/karaktarer/alpackan-alma/premium/` (`uttryck.html`, `alma-rigg.json`, `cut/`). Byggd på lammets rigg. Ansiktet, nosfläcken och tänderna ritas i kod. Kroppen är 659 px hög i 1024-rutan, så hon visas 1,106 gånger apans skala för att bli lika stor.

```delar
body, ear-l, ear-r, arm-l, arm-r, leg-l, leg-r, tail
```

## Prompt
Utkastet och redigeringarna: `assets/karaktarer/alpackan-alma/premium/prompter.md`. Vald tagning: `original/alma-platt.jpg` (fluffig B).

```prompt
Alma, a cute little alpaca for a toddler picture book in soft wax crayon: one soft rounded egg-shaped body with a fluffy, gently bumpy wool outline and a few light curly crayon squiggles, warm cream colour, a lighter cloud-like wool tuft on top of the head, two long upright ears with pink insides, a pale cream muzzle patch with a small dark-brown nose, a happy smile with two small white front teeth, soft pink cheeks, short fluffy arms and legs with light-brown hooves, a small fluffy tail, a thick clean white sticker border.
```

**Öron och tänder (Sanna 2026-12-02, 070):** kortare öron, lite utåt (`premium/skript/alma_oron_kort.py`: skala 0,68 × 0,62 och ±14° kring vridpunkterna, vita kanten lagd tillbaka till full bredd; originalen i `premium/cut/v1/`). Små rundade tänder under leendet (`TANDPAR` i `uttryck.html`, 13 × 15 px, ljus kontur).
