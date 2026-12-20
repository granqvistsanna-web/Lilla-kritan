# Sköldpaddans Meshy-rigg (20/12) har en ny sorts skelett: purebind_armature med joint_01–joint_23 utan namn.
# Ger benen de namn verktygen redan känner (meshy-fixa-rigg.py, three.js-provet, fframes): python3 byt-bennamn.py in.glb ut.glb
# Lederna mätta i rigg-läget: framben 4 leder (nyckelben inne i skölden, överben, knä, fot), bakben 3 (höft, knä, fot), inga tår.
import json, struct, sys
NAMN = {'joint_01': 'hips', 'joint_02': 'chest',
        'joint_23': 'neck_01', 'joint_22': 'neck1', 'joint_21': 'head',
        'joint_16': 'tail_01', 'joint_15': 'tail_02', 'joint_14': 'tail_03', 'joint_13': 'tail_04',
        'joint_09': 'clavicle.L', 'joint_08': 'frontLwr.L', 'joint_07': 'frontHorselink.L', 'joint_06': 'frontToe.L',
        'joint_20': 'clavicle.R', 'joint_19': 'frontLwr.R', 'joint_18': 'frontHorselink.R', 'joint_17': 'frontToe.R',
        'joint_05': 'rearLeg.L_01', 'joint_04': 'rearLwr.L', 'joint_03': 'rearFoot.L',
        'joint_12': 'rearLeg.R_01', 'joint_11': 'rearLwr.R', 'joint_10': 'rearFoot.R'}
b = bytearray(open(sys.argv[1], 'rb').read()); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n])
for nd in j['nodes']:
    if nd.get('name') in NAMN: nd['name'] = NAMN[nd['name']]
js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
rest = bytes(b[20 + n:])
open(sys.argv[2], 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + len(rest)) + struct.pack('<II', len(js), 0x4E4F534A) + js + rest)
