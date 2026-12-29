#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/london_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-london/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/london_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-london.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-london'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.4, '01b': 2.4, '02': 2.55, '03': 1.6, '04': 0.86, '05': 2.5, '06': 0.8, '07': 1.75, '08': 3.1, '10': 1.15, '11': 1.1, '12': 3.0, '13': 0.75, '14': 2.0, '15': 2.5, '16': 1.4, '17': 1.35, '18': 2.6, '19': 1.0, '20': 1.75, '21': 2.1, '22': 1.4, '23': 1.25, '24': 1.87, '25': 3.2, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.3, '30b': 2.3, '31': 2.2, '32': 0.96, '33': 0.75, '34': 1.3, '35': 1.12, '36': 1.45, '37': 2.0, '38': 1.0, '39': 0.86, '40': 2.8, '41': 1.5, '42': 1.6, '43': 1.6, '44': 2.2, '46': 1.25, '47': 1.2, '48': 2.2, '49': 0.75, '50': 1.05, '51': 0.95, '52': 0.95, '53': 1.55, '54': 0.75, '55': 1.4, '56': 2.4, '57': 1.19, '58': 2.07, '59': 1.22, '60': 1.15, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 134, skrivna av avsnitt/134-bussen-till-london/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/london_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
