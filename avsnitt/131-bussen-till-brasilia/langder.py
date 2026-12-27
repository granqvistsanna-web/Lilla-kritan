#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/brasilia_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-brasilia/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/brasilia_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-brasilia.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-brasilia'
# raderna som står ordagrant i 110 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.4, '01b': 2.3, '02': 2.55, '03': 1.5, '04': 0.86, '05': 2.7, '06': 0.9, '07': 2.9, '08': 2.4, '10': 1.3, '11': 1.05, '12': 3.0, '13': 1.05, '14': 2.0, '15': 3.1, '16': 1.4, '17': 1.1, '18': 2.5, '19': 0.75, '20': 2.1, '21': 3.0, '22': 1.1, '23': 1.35, '24': 1.87, '25': 3.1, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.05, '31': 1.9, '32': 0.96, '33': 0.95, '34': 2.2, '35': 1.12, '36': 0.75, '37': 1.7, '38': 1.0, '39': 0.86, '40': 2.6, '41': 1.1, '42': 1.7, '43': 1.2, '44': 2.3, '45': 1.9, '46': 1.4, '47': 1.35, '48': 2.2, '49': 0.8, '50': 0.95, '51': 0.65, '52': 0.95, '53': 0.9, '54': 0.75, '55': 0.85, '56': 2.5, '57': 1.19, '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 131, skrivna av avsnitt/131-bussen-till-brasilia/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/brasilia_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
