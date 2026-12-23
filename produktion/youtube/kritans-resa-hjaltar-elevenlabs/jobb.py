#!/usr/bin/env python3
"""Skriver jobb.json till gen.py: en hjältebild per avsnitt i Kritans resa.
Ett djur stort och nära, en eller två vänner, nallen i bussfönstret (Sanna 2026-12-22: djuren i fokus, nallen liten, lugna miner)."""
import json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
F = 'produktion/youtube/kritans-resa-hjaltar-elevenlabs'
BUSS = 'avsnitt/104-bussen-till-savannen/thumbnail/flow/miniatyr-utan-text.png'
NALLE = 'produktion/kritans-resa/nalle-flow/start-framifran.jpg'
def jobb(id, djur, scen, plats):
    return id, {'bilder': [BUSS, f'{F}/ref/{id}.jpg', NALLE], 'prompt': (
      'Image 1 shows the chunky wooden toy bus (yellow body, red stripe, cream round wheels with red dots, rounded cream window frames) and the look: keep the bus design exactly, but do not copy the animals, the framing or the landscape. '
      f'Image 2 is the character sheet of the animals: keep each one exactly on-model in colours, markings and simple shapes ({djur}). '
      'Image 3 is the bear who rides the bus: brown teddy bear, cream muzzle, red t-shirt with thin white stripes. '
      f'A calm, cosy picture-book illustration for toddlers, in soft waxy crayon texture, every animal with a clean even white paper-sticker border: {scen} '
      'Every animal has open, round, shiny black eyes, soft pink cheeks and a small gentle closed-mouth smile; relaxed bodies, calm and friendly, not excited. '
      'Behind them, on the right, the yellow toy bus stands large and close, partly covered by the animals. The bear sits inside and looks out of its front window, his whole face clearly visible in the window, much smaller than the main animal, with two open round black eyes and a small gentle smile. No animal covers his face. '
      f'Background: {plats}, few big simple shapes with soft depth, clearly lighter or darker than the animals so that they stand out. '
      'Composition: the LEFT 42 percent of the image is empty background only; all animals and the bus stay entirely in the right 58 percent. The animals are cropped by the bottom edge. A little space above all heads and ears. The bottom right corner has nothing important. '
      'Natural soft colours, not neon, not washed out. Each animal appears exactly once. No text, no letters, no numbers, no extra animals, no people.')}
J = dict([
 jobb('104', 'golden lion with a round rust-orange mane, yellow giraffe with orange-brown spots and two small horns, grey elephant',
   'the lion is the hero, very large and close up, its face turned straight to the viewer at about 60 percent of the image width, the head with the mane about half as tall as the image. The giraffe stands behind the lion on its left side with its long neck and whole head visible above. The grey elephant peeks in, smaller, at the lower right with its trunk softly curved.',
   'warm golden savanna grass, soft low hills and a clear light blue sky'),
 jobb('106', 'cream-white polar bear with small round ears, black nose and a thin grey-blue outline; smooth dark grey seal; small light blue-grey arctic fox with pointed ears and a fluffy tail',
   'the polar bear is the hero, very large and close up, its face turned to the viewer at about 60 percent of the image width, the head about half as tall as the image. The small grey seal lies in front at the lower right, and the little fox peeks out at the lower left side of the polar bear.',
   'light turquoise-blue snow and ice with a few soft icebergs, and a deeper clear blue sky behind the polar bear so that its cream head stands out'),
 jobb('107', 'scarlet red parrot with a white face patch, cream curved beak and yellow and blue wing feathers; brown monkey with a peach face; bright green tree frog with orange toes',
   'the red parrot is the hero, very large and close up, sitting on a thick brown branch, its face turned to the viewer in a three-quarter view at about 60 percent of the image width, both wings folded, exactly two wings. The brown monkey peeks in from behind it, smaller, on the right side below the bus window, and the small green frog sits on the branch at the lower left.',
   'a sunny open jungle with a few big soft green leaves and palm trees and a light yellow-green sky, never dark or crowded'),
 jobb('108', 'cream-white cow with black patches, small yellow horns, pink ears and a big pink muzzle; woolly cream lamb with a grey-beige face; round pink pig',
   'the cow is the hero, very large and close up, its face turned to the viewer at about 60 percent of the image width, the head about half as tall as the image. The small woolly lamb stands in front at the lower left of the cow, and the round pink pig stands at the lower right.',
   'soft summer-green meadow hills, one small simple red barn far away between the cow and the bus, and a clear light blue sky'),
])
# varv 2: v1-bilden redigeras (figurerna och stilen stämde, placeringen inte)
def andra(id, vad):
    return id + '-2', {'bilder': [f'{F}/v1/{id}.png', f'{F}/ref/{id}.jpg'], 'prompt': (
      'Edit image 1. Keep its crayon style, colours, white sticker borders, the wooden toy bus and the bear in its window. Image 2 is the character sheet of the animals, keep them on-model. '
      f'Change only the composition: {vad} '
      'The LEFT 45 percent of the image is empty background only. All animals keep open round black eyes and small gentle closed-mouth smiles. The bear in the window has two open round eyes and a small gentle smile, his whole face visible. '
      'Each animal appears exactly once. No text, no letters, no extra animals.')}
J.update([
 andra('106', 'move everything to the right. The polar bear head is centred at 62 percent of the image width and is about half as tall as the image, its body goes behind the bus side, not to the left. The bus is behind the polar bear at the right edge with the bear window at about 88 percent of the image width, clear of the polar bear head. The seal lies at the bottom right, smaller. The little fox sits in front of the polar bear chest at about 52 percent of the image width, smaller, its tail on its right side.'),
 andra('107', 'remove the big leaves in the left part. The parrot stays large with its whole beak to the right of 47 percent of the image width. The green frog moves to the right side: it sits on the branch at about 77 percent of the image width, right of the parrot. The monkey hangs by one arm from a green vine at the right edge at about 92 percent of the image width, whole and small, below the bus window, not covering the bear.'),
 andra('108', 'the cow is the hero: make it much larger, its head centred at 62 percent of the image width and about half as tall as the image, facing the viewer, with a clear gentle smile on the pink muzzle, its body going down behind the lamb and the pig. The bus is behind the cow at the right edge with the bear window at about 90 percent of the image width, clear of the cow. The lamb is smaller, at the bottom at about 52 percent of the image width, and the pig is smaller, at the bottom at about 83 percent; both cropped by the bottom edge and with a gentle smile. The small red barn stands far away at about 47 percent of the image width.'),
])
# varv 3: 107 ur v1 igen, bara vännerna och nallens ögon ändras (varv 2 gjorde papegojan liten och satte en lian över nallen)
J['107-3'] = {'bilder': [f'{F}/v1/107.png', f'{F}/ref/107.jpg'], 'prompt': (
  'Edit image 1. Keep the big red parrot, the bus, the branch, the palm trees and the background exactly as they are, same size and same place. Make only these three changes: '
  '1) Remove the green frog on the left and fill with background and the plain branch. '
  '2) Remove the brown monkey completely, also the part under the branch, and let the same green tree frog from image 2 sit there instead, on top of the branch at the right, about as wide as the bus wheel, looking towards the viewer with a gentle smile. '
  '3) The bear in the bus window has two open round shiny black eyes and a small gentle closed-mouth smile. '
  'Exactly one parrot, one frog and one bear. No monkey, no vines, no text.')}
# varv 4: renare (Sanna 22/12: "are heros a bit too cluttered"): ett djur, nallen i bussen, lugn bakgrund
def ren(id, fil, hjalte, bort, bg):
    return id + '-ren', {'bilder': [f'{F}/{fil}.png'], 'prompt': (
      f'Edit this image: make it much simpler and calmer. Remove {bort} completely. '
      f'Keep {hjalte} exactly as it is: same design, same size, same position, same face, same white sticker border; where a removed animal covered it, complete its body simply. '
      'Keep the yellow wooden toy bus exactly as it is, same design, same position, with its cream wheels, and the brown bear in the red striped shirt in its window, with two open round black eyes and a small gentle smile, not waving. '
      f'Background: only {bg}. No plants, no grass tufts, no other objects. Same soft crayon texture and natural colours. '
      'Exactly one animal and one bear in the image. No text, no letters.')}
J.update([
 ren('104', 'v1/104', 'the big lion', 'the giraffe (head, neck, body and legs), the elephant, all clouds, bushes and trees', 'plain golden savanna ground, one soft low hill line and a plain light blue sky'),
 ren('106', 'v2/106-2', 'the big polar bear', 'the fox, the seal and the iceberg', 'plain pale turquoise ice ground and a plain clear blue sky'),
 ren('107', 'v1/107', 'the big red parrot on its branch', 'the green frog, the brown monkey (also its body under the branch), and all palm trees and plants', 'a plain soft green ground, one soft darker green line of jungle bushes at the horizon, a plain light yellow-green sky and two big simple green leaves hanging in from the top right corner'),
 ren('108', 'v2/108-2', 'the big cow', 'the lamb, the pig and all clouds', 'one plain soft green meadow hill and a plain light blue sky'),
])
# varv 5: bussen i bakgrunden som på savannen och i djungeln (Sanna 22/12: "keep bus in bg as djungel or savannen")
def bakom(id, djur, bg):
    return id + '-bakom', {'bilder': [f'{F}/v4/{id}-ren.png', f'{F}/v4/104-ren.png'], 'prompt': (
      f'Image 1 shows the character: {djur}. Image 2 shows the composition to copy: a big animal in the foreground and the yellow toy bus further back. '
      f'Make image 2 again with the {djur} from image 1 instead of the lion, on this background: {bg}. '
      'The bus is the same size and in the same place as in image 2: smaller, standing on the ground in the distance at the right, BEHIND the animal. Nothing of the bus is in front of the animal; the animal overlaps the bus slightly, never the other way round. '
      f'The {djur} sits facing the viewer, head centred at 61 percent of the image width and about half as tall as the image, body upright and cropped by the bottom edge like the lion, no body behind or beside the bus. Same face, same colours, same even white sticker border as in image 1. '
      'The brown bear in the red striped shirt looks out of the front bus window, whole face visible, two open round black eyes, small gentle smile, not waving. '
      'Exactly one animal and one bear. No lion, no plants, no clouds, no text.')}
J.update([
 bakom('106', 'cream-white polar bear', 'plain pale turquoise ice ground, one soft low snow hill line and a plain clear blue sky'),
 bakom('108', 'cream-white cow with black patches, small yellow horns, pink ears and a big pink muzzle', 'plain soft green meadow, one soft low hill line and a plain light blue sky'),
])
print('saknas:', [p for j in J.values() for p in j['bilder'] if not os.path.exists(p)])
json.dump(J, open(f'{F}/jobb.json', 'w'), ensure_ascii=False, indent=1)
