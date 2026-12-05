# Alligatorn Allie – Flow-prompter

Google Flow, Nano Banana Pro, 0 krediter, projekt `lk-alligator-v2` (2026-12-05). Lämna bildformatet osatt (ger 1024²); 1:1 och 4:3 avvisades. Två tagningar per prompt.

## 1. Första tagningen (A och B)

Bild 1–3: `apan-alfons/premium/original/alfons-forsta-b.jpg`, `elefanten-elsa/premium/original/elsa-forsta-b.jpg`, `hunden-hugo/premium/original/hugo-forsta-b.jpg`. Ger `original/allie-forsta-a.jpg` och `-b.jpg`. Sanna valde A, sedan "mer alligator".

```prompt
Images 1, 2 and 3 are STYLE and SIZE references only, not their subjects: draw a NEW character from the same set in exactly their style and at exactly their size in the frame. A little alligator: ONE round soft egg-shaped body (head and body in one, no neck), slightly wider at the bottom, soft green (#6FA84A). A pale yellow-green (#C9DE8A) tummy patch, a soft oval lying flat on the lower front of the body inside the body silhouette. A wide, short, rounded snout seen from the front: a soft lighter green oval muzzle on the lower part of the face, with two tiny dark nostril dots near its top, the mouth closed in a gentle happy smile line across the muzzle, NO teeth. Two small round green eye bumps sitting on top of the head like little domes, part of the body outline. A thick green tail that tapers to a rounded tip, peeking out at the lower right side, clearly away from the arm, long enough to tuck behind the body. Premium, well-crafted toddler picture-book illustration in soft wax crayon and oil pastel, neat and controlled, not messy, with flat even crayon colour and fine paper grain, no 3D shading. NO dark outline: instead a THICK, clean, even, smooth white sticker border all around the whole silhouette, like a die-cut vinyl sticker. CUTE FACE: two medium black oval eyes just under the eye bumps, set a little wide apart, each with one tiny white shine dot, soft pink round blush cheeks beside the muzzle, a small happy smile. BUILT FOR CUT-OUT ANIMATION: both arms are short rounded green nubs held slightly out from the body with a clear gap, the two short legs are separate and slightly apart with big oval green feet, nothing overlapping the tummy. Standing, facing the viewer, centered, full body with plenty of space above and below, on a pure solid white background, no shadow, no ground, no text.
```

## 2. Mer alligator (C och D) – vald: C

Bild 1: `original/allie-forsta-a.jpg`, bild 2: `alfons-forsta-b.jpg`. Ger `original/allie-mer-a.jpg` (C, vald) och `allie-mer-b.jpg` (D).

```prompt
Image 1 is the character to redraw, Image 2 is a STYLE and SIZE reference only. Redraw the little green character of Image 1 so it clearly reads as an ALLIGATOR at first glance, keeping exactly the same soft wax-crayon style, the same size and position in the frame, the same front-facing standing pose, the same arm nubs, legs and feet, and the same thick clean white sticker border. Make it more alligator: a LONG, wide, flat rounded alligator snout that sticks out clearly from the lower half of the face like a broad rounded muzzle, lighter green, with two raised round nostril bumps at the very tip of the snout; the two eyes sitting up high on top of the head on raised round eye bumps, like an alligator peeking out of the water; a row of soft rounded green scale bumps along the top of the head between and behind the eye bumps; a pale yellow-green (#C9DE8A) belly with soft horizontal crayon stripes like alligator belly scales; a slightly darker green (#5E9A3E) back with a few soft round scale bumps on the shoulders; a thick long green tail peeking out at the lower right side with a row of soft rounded bumps along its top edge, tapering to a rounded tip, long enough to tuck behind the body. Still cute and friendly for toddlers: a long gentle closed smile running along the snout, NO teeth, two medium black oval eyes with one tiny white shine dot each, soft pink blush cheeks behind the snout. Body still one round soft shape, head and body in one, no neck. Premium, well-crafted toddler picture-book illustration in soft wax crayon and oil pastel, flat even crayon colour and fine paper grain, no 3D shading, NO dark outline. BUILT FOR CUT-OUT ANIMATION: arm nubs held slightly out with a clear gap, legs separate and slightly apart, nothing overlapping the belly. Centered, full body with plenty of space above and below, pure solid white background, no shadow, no ground, no text.
```

## 3. Faceless

Bild 1: `original/allie-mer-a.jpg`. Ger `original/allie-faceless.jpg` (vald) och `allie-faceless-b.jpg`.

```prompt
Edit Image 1. Keep the alligator EXACTLY the same: same round green body, pose, position and size in the frame, same row of rounded scale bumps on top of the head, same two eye bumps, same wide lighter green snout shape, same darker round scale spots on the sides, same pale yellow-green striped belly, same green arm nubs, same green legs and feet, same green tail with its bumps, same flat wax-crayon texture, same thick clean white sticker border, same pure white background. ONLY change: remove both eyes, remove the pink blush cheeks, remove the two nostrils, remove the long smile line and remove the faint lines above the snout. Fill those areas with the same flat crayon colour around them, seamlessly, so the snout is one blank even lighter green shape with exactly the same outline as before and the face above it is blank green. No other changes, no shadow, no text.
```

## 4. Bara kroppen

Bild 1: `original/allie-faceless.jpg`. Ger `original/allie-body-flow.jpg` (vald) och `allie-body-flow-b.jpg`. Kroppen var lite mindre än faceless-bilden: skalad 1,035 och flyttad 3 px ner innan `delar.py`.

```prompt
Edit Image 1. Keep the alligator's round green body EXACTLY the same: same shape, position and size in the frame, same row of rounded scale bumps on top of the head, same wide lighter green snout band with its bumps, same blank face, same darker round scale spots on the sides, same pale yellow-green striped belly, same flat green wax-crayon texture, same thick clean white sticker border, same pure white background. ONLY change: remove both arm nubs, both legs with the feet and the tail. Close the outline with the same smooth round curve along the sides and the bottom, and continue the same green crayon texture and white sticker border seamlessly where they were. No other changes, no shadow, no text.
```
