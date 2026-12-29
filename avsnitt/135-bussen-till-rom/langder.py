#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/rom_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-rom/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/rom_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-rom.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-rom'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.4, '01b': 2.4, '02': 2.55, '03': 1.5, '04': 0.86, '05': 3.0, '06': 0.9, '07': 2.2, '08': 1.75, '10': 1.15, '11': 1.1, '12': 2.9, '13': 0.95, '14': 1.6, '15': 3.0, '16': 1.3, '17': 1.25, '18': 2.4, '19': 0.95, '20': 2.4, '21': 1.5, '22': 1.2, '23': 1.35, '24': 1.87, '25': 3.1, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 0.85, '31': 1.6, '31b': 1.9, '32': 0.96, '33': 0.95, '34': 1.55, '35': 1.12, '36': 1.15, '37': 1.7, '38': 1.0, '39': 0.86, '40': 2.4, '41': 1.75, '42': 1.5, '43': 2.8, '44': 2.2, '45': 2.3, '46': 1.5, '47': 1.2, '48': 2.2, '49': 0.8, '50': 0.9, '51': 0.8, '52': 1.0, '53': 0.8, '54': 0.95, '55': 0.85, '56': 2.7, '57': 1.19, '58': 2.07, '59': 1.22, '60': 1.15, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 135, skrivna av avsnitt/135-bussen-till-rom/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/rom_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
