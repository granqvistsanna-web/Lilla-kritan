#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/mada_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-madagaskar/ mäts den, annars används uppskattningen här.
Efter inspelningen 28/12: kör det här, bygg om, sätt FIKA i stopp/src/mada.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-mada.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-madagaskar'
# raderna som står ordagrant i 110 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.65, '01b': 1.75, '02': 2.55, '03': 1.75, '04': 0.86, '05': 1.82, '06': 0.95, '07': 2.1, '08': 1.6, '09': 1.75, '10': 1.25, '11': 1.05, '12': 2.75, '13': 1.1, '14': 1.9, '15': 2.05, '16': 1.35, '17': 1.1, '18': 2.5, '19': 0.95, '20': 1.75, '21': 1.45, '22': 1.6, '23': 1.2, '24': 1.35, '25': 1.87, '26': 3.3, '27': 1.45, '28': 2.67, '29': 1.1, '30': 1.7, '31': 0.85, '32': 1.75, '33': 0.96, '34': 0.85, '35': 1.6, '36': 1.12, '37': 0.9, '38': 1.35, '39': 1.0, '40': 0.86, '41': 2.7, '42': 1.15, '43': 2.15, '44': 0.6, '45': 0.85, '46': 1.75, '47': 1.45, '48': 1.35, '49': 2.2, '50': 0.85, '51': 0.95, '52': 0.85, '53': 1.05, '54': 0.85, '55': 0.8, '56': 0.95, '57': 2.9, '58': 1.19, '59': 2.07, '60': 1.22, '61': 1.45, '62': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 123, skrivna av avsnitt/123-bussen-till-madagaskar/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/mada_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
