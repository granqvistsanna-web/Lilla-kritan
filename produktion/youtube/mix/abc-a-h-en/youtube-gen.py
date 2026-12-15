#!/usr/bin/env python3
# Skriver youtube.md för ABC-långmixarna ur kapitel.txt (kör efter bygget): python3 youtube-gen.py a-h|i-p <längd i min> [länk]
import sys, re, os, subprocess as sp
os.chdir(os.path.dirname(os.path.abspath(__file__)))
sp_, mins = sys.argv[1], sys.argv[2]; lank = sys.argv[3] if len(sys.argv) > 3 else None
A = '../../alfabet'
S = {'a':'The Hungry Alligator','b':'The Bear Wants to Play','c':'The Cow Wants a Ride','d':'The Dino Knocks on the Door','e':'The Elephant Wants to Play','f':'The Firefly Wants a Race','g':'The Pig Wants a Friend','h':'The Horse Wants Some Shade','i':'The Iguana Builds a House','j':'The Jelly Bean Gets a Jacket','k':'The Kitty Has a Party','l':'Peekaboo with the Lamb','m':'The Mouse and the Moon','n':'The Nurse Opens the Box','o':"The Owl's Snack Time",'p':'The Panda Stays Dry'}
W = {'a':'alligator, apple, avocado','b':'bear, ball, balloon','c':'cow, car, cookie','d':'dinosaur, door, doll','e':'elephant, eagle, egg','f':'firefly, finch, flag','g':'grasshopper, grapes, gift','h':'horse, hat, honeybee','i':'iguana, ice, igloo','j':'jelly bean, jacket, juice','k':'kitty, kazoo, kite','l':'lamb, log, leaves','m':'mouse, moon, milk','n':'nurse, necklace, nut','o':'owl, orange, ox','p':'panda, palm leaf, penguin'}
letters = [c for c in W if sp_[0] <= c <= sp_[-1]]
kap = [l.split(' ', 1) for l in open(f'../abc-{sp_}-en/kapitel.txt').read().split('\n') if l]
chap = '\n'.join(f'{t} The letter {c}: {S[c.lower()]}' for t, c in kap)
a, z = letters[0].upper(), letters[-1].upper()
titel = f"Crayon's ABC! Letters {a} to {z} 🖍️ Learn the Alphabet for Toddlers | Tiny Crayon TV"
words = '; '.join(f'{c.upper()} is for {W[c].split(", ")[0]}' for c in letters)
cc = []
for c in letters:
    for l in open(f'{A}/abc-{c}-recept-3/en/youtube.md').read().split('\n'):
        if l.startswith('Sound:') and l not in cc: cc.append(l)
ccs = ('\n' + '\n'.join(cc)) if cc else ''
txt = f"""# Crayon's ABC {a}–{z} (engelska mixen) – text till YouTube
{('Uploaded 15 Dec 2026, public: ' + lank) if lank else 'Inte uppladdad än.'}

Kanal: **Tiny Crayon TV** (`@TinyCrayonTV`). Fil: `abc-{sp_}-en.mp4` (1920×1080, byggd med `satt-ihop.py {sp_}`, bara de godkända engelska bokstavsfilmerna). Miniatyr: `thumbnail/miniatyr-strimma-en.png` (blå strimma, bokstavsklossar, "{mins} min").

Kapitlen är skarvarna i `kapitel.txt` (där varje film börjar i den färdiga mixen). CC BY-krediter ur delarnas `en/youtube.md`: {'se kreditraden' if cc else 'inga'}.

**Inställningar:** Yes, it's made for kids. English (US). Offentlig direkt. Spellistor: All episodes, Crayon's ABC.

## Titel
```
{titel}
```

## Beskrivning
```
Learn the alphabet with the crayon! Eight little letter stories in one long, cozy watch, from {a} to {z}. In every story the crayon draws a letter, the letter gets a friend, and everything the crayon draws starts with the same letter – except when the crayon is being silly. Point, say the words together, and dance with the letters at the end of every story.

{words}.

Crayon's ABC is made for toddlers and little ones, about 1–4 years old. One letter at a time, lots of repetition, and pauses so little ones can answer.

{chap}

Subscribe to tiny crayon tv to find new songs and little stories for the youngest ones.

#alphabet #abc #toddlers #tinycrayontv{ccs}
```

## Taggar
```
abc for toddlers, learn the alphabet, alphabet for kids, letters {a.lower()} to {z.lower()}, abc song, learn letters, phonics for toddlers, toddler learning, preschool, kindergarten, cartoons for kids, 1 year old, 2 year old, 3 year old, crayon, tiny crayon tv
```
"""
open(f'../abc-{sp_}-en/youtube.md', 'w').write(txt)
print(txt[:300])
