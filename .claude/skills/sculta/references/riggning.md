# Från Sculta-GLB till rörliga delar i three.js

Sculta ger en GLB där varje named part är en nod. Vridpunkterna kommer från `rigg.json` (Sculta-koordinater, Z upp).

## Kontrollera noderna

```bash
python3 - x.glb <<'PY'
import json, struct, sys
b = open(sys.argv[1], 'rb').read()
n = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + n])
for i, nd in enumerate(j['nodes']): print(i, nd)
PY
```
Förväntat (0.4.6): en nod per part med `name`. Delar med samma form delar mesh och har `translation`/`rotation`/`scale` (dedup). Den första delen har ingen transform.

## Baka, sätt vridpunkt, vrid

```js
// Sculta (x,y,z) -> glTF/three (x, z, -y)
const piv = ([x, y, z]) => new THREE.Vector3(x, z, -y);

root.updateMatrixWorld(true);
const del = {};
root.traverse(o => {
  if (!o.isMesh) return;
  o.geometry = o.geometry.clone().applyMatrix4(o.matrixWorld); // baka nodens transform
  o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1);
  del[o.name] = o;
});
root.updateMatrixWorld(true);

for (const [namn, p] of Object.entries(rigg.vridpunkter)) {
  const g = new THREE.Group();
  g.name = namn + '_led';
  g.position.copy(piv(p));
  (del[rigg.forald[namn]] ?? root).add(g);  // föräldern: kroppen
  g.attach(del[namn]);                      // attach bevarar världsläget
}
// vrid sedan g.rotation.* för örat, armen, svansen
```
Provat med three 0.187 i node: örat behöll formen (z-tjocklek 0,12) och vreds kring vridpunkten. Kroppen är roten; lägg dess `Group`-barn under kroppens mesh bara om kroppen ska flytta dem (annars under `root`).

## Ordning och fallgropar

- Baka **före** du bygger grupperna. Förälder/barn i GLB (`group()`) är bara en hierarki med identitet.
- Vänster/höger: `_v` är -X, `_h` är +X i Sculta (GLB: samma X). Figurens front -Y blir +Z i three.js.
- Rigga i three.js och animera med `render(t)`-metoden som scenerna redan använder; Sculta rör inget.
- Behövs äkta skinning (böjda ben, mjuk svans)? Det är BoneDry (`npx -y bonedry-3d`) eller flera korta delar i en kedja. Dela hellre svansen i 3–4 parts än att skinna.
