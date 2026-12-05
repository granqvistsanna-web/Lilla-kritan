# Alligatorn Allie

**Art:** alligator · **Favoritsak:** – · **Status:** ✅ Referensark klart

> **Art direction v2 (2026-12-05):** ny figur för engelska ABC A (`produktion/youtube/alfabet/abc-a-recept-3/index.html?en`), där hon ersätter den gamla alligatorn från sidan (`rekvisita/alligator.md`). Gjord med skillen `lk-figur` som Apan Alfons, framifrån och lika stor (fötterna i `FOTTER 919`). Allt ligger i [`assets/karaktarer/alligatorn-allie/premium/`](../assets/karaktarer/alligatorn-allie/premium/).
>
> **Konsten** (Google Flow, Nano Banana Pro, 0 krediter, projekt `lk-alligator-v2`): först `original/allie-forsta-a.jpg`, sedan på Sannas önskan en tagning som ser mer ut som en alligator. Sanna valde C, `original/allie-mer-a.jpg` (`allie-mer-b.jpg` är D). Ur C: `allie-faceless.jpg` och `allie-body-flow.jpg` (`-b` är andra tagningarna). Prompterna står i [`premium/prompter.md`](../assets/karaktarer/alligatorn-allie/premium/prompter.md).
>
> **Delar** (`premium/skript/`): `allie_delar.py` delar svansen från höger ben (de satt ihop), `allie_rot.py` ger benen och svansen långa rötter 80 px in under kroppen och ritar armarna som runda gröna stumpar med `-fram`-kopior. Sedan `tunn_kant.py 10` och `klapparm.py`. Vridpunkter i `allie-rigg.json`. Nosen ligger kvar i kroppsbilden; konturer för ritintrot i `allie-faceless-kontur.json`, `allie-nos-kontur.json` och `allie-mage-kontur.json`.
>
> **Ansikte i kod** ([`premium/uttryck.html`](../assets/karaktarer/alligatorn-allie/premium/uttryck.html), samma API som Alfons): ögon (404, 266) och (612, 266), rx 20, ry 30; kinder (290, 371) och (719, 371); näsborrar (444, 396) och (573, 396); leendet längs nosen, linjer `#4a6236`. Inga öron. Ingen sovbild än.

## Utseende
- Form: en rund äggform (huvud och kropp i ett) med en bred platt nos framifrån, två ögonknölar och en rad runda fjällknölar på huvudet, två korta armstumpar, två korta ben och en tjock svans med knölar.
- Färger: mjukt grön (`#6FA84A`) med mörkare runda fjällfläckar (`#5E9A3E`) på sidorna, ljusare grön nos, ljust gulgrön (`#C9DE8A`) randig mage.
- Kännetecken: den breda nosen, fjällknölarna på huvudet och den randiga magen.

## Personlighet
- Glad och hungrig. Smakar på allt som börjar på A.

## Röst och repliker
- Röst: ingen; hon svarar med ansiktet, hopp och glada ljud.
- Återkommande replik: –
- Ljud: chomp.

## Cut out-delar
```delar
body without arms and legs (snout baked in), left arm, right arm, left leg, right leg, tail (eyes, cheeks, nostrils and mouth are drawn in code)
```

## Prompt
```prompt
A little alligator, ONE round soft egg-shaped body (head and body in one, no neck), soft green (#6FA84A) wax crayon with flat even colour and fine paper grain, no dark outline, a thick clean white sticker border. A long, wide, flat rounded snout seen from the front, lighter green, with two raised nostril bumps at its tip; two round eye bumps high on top of the head and a row of soft rounded scale bumps between and behind them; a few darker green (#5E9A3E) round scale spots on the sides; a pale yellow-green (#C9DE8A) belly with soft horizontal crayon stripes; short rounded green arm nubs, two short legs with big oval feet, a thick green tail with soft bumps peeking out at the lower right. Two medium black oval eyes with a tiny white shine, soft pink blush cheeks, a long gentle closed smile along the snout, no teeth.
```
