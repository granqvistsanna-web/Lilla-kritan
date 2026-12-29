#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/stockholm_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-stockholm/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/stockholm_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-stockholm.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-stockholm'
# raderna som står ordagrant i 110 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.55, '01b': 2.35, '02': 2.55, '03': 1.75, '04': 0.86, '05': 2.6, '06': 1.15, '07': 1.45, '08': 1.95, '10': 1.45, '11': 1.05, '12': 3.1, '13': 0.9, '14': 1.4, '15': 2.6, '16': 1.25, '17': 1.45, '18': 2.4, '19': 1.0, '20': 1.7, '21': 1.75, '22': 1.3, '23': 1.35, '24': 1.87, '25': 3.2, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.2, '31': 2.4, '32': 0.96, '33': 1.15, '34': 2.2, '35': 1.12, '36': 1.0, '37': 1.25, '37b': 1.9, '38': 1.0, '39': 0.86, '40': 2.5, '41': 1.0, '42': 1.4, '43': 1.35, '44': 1.75, '45': 1.95, '46': 1.3, '47': 1.35, '48': 2.2, '49': 0.95, '50': 0.85, '51': 0.85, '52': 0.85, '53': 1.0, '54': 1.0, '55': 1.0, '56': 2.6, '56b': 2.55, '57': 1.19, '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 127, skrivna av avsnitt/127-bussen-till-stockholm/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/stockholm_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
